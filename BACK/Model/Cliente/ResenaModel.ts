import { conexion } from "../conexion.ts";

interface ResenaData {
  calificacion?: number;
  comentario?: string | null;
}

interface ResenaEntregaData extends ResenaData {
  puntualidad?: number | null;
  trato?: number | null;
}

let tablaEntregaVerificada = false;

export class ResenaCliente {
  private static async asegurarTablaEntrega() {
    if (tablaEntregaVerificada) return;
    await conexion.execute(`
      CREATE TABLE IF NOT EXISTS resenas_entrega (
        id_resena_entrega INT AUTO_INCREMENT PRIMARY KEY,
        id_pedido INT NOT NULL,
        id_cliente INT NOT NULL,
        id_empresa INT NOT NULL,
        id_proveedor INT NULL,
        calificacion TINYINT NOT NULL,
        puntualidad TINYINT NULL,
        trato TINYINT NULL,
        comentario TEXT NULL,
        fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        activo TINYINT(1) NOT NULL DEFAULT 1,
        UNIQUE KEY uq_resena_entrega_pedido (id_pedido),
        KEY idx_re_cliente_activo (id_cliente, activo),
        KEY idx_re_proveedor (id_proveedor)
      )
    `);
    tablaEntregaVerificada = true;
  }

  static async Listar(id_cliente: number) {
    await this.asegurarTablaEntrega();

    const pendientesRaw = await conexion.query(
      `SELECT p.id_pedido AS idPedido, p.fecha_pedido AS fecha,
              e.nombre AS empresa, e.logo_url AS empresaLogo,
              pr.id_producto AS idProducto, pr.nombre AS producto,
              (SELECT pi.url FROM producto_imagenes pi
               WHERE pi.id_producto = pr.id_producto
               ORDER BY pi.orden ASC LIMIT 1) AS productoImagen,
              dp.cantidad, dp.precio_unitario AS precioUnitario
       FROM pedidos p
       INNER JOIN estados_pedido ep ON ep.id_estado = p.id_estado
       INNER JOIN empresas e ON e.id_empresa = p.id_empresa
       INNER JOIN detalle_pedido dp ON dp.id_pedido = p.id_pedido
       INNER JOIN productos pr ON pr.id_producto = dp.id_producto
       WHERE p.id_usuario = ? AND ep.nombre_estado = 'Entregado'
         AND NOT EXISTS (
           SELECT 1 FROM resenas r
           WHERE r.id_cliente = p.id_usuario
             AND r.id_producto = pr.id_producto
             AND r.activo = 1
         )
       ORDER BY p.fecha_pedido DESC, p.id_pedido DESC, pr.nombre ASC`,
      [id_cliente],
    );

    // Un producto solo aparece una vez en pendientes (tomando el pedido entregado más reciente)
    const productosVistos = new Set<number>();
    const pendientes = [];
    for (const fila of pendientesRaw) {
      const idProd = Number(fila.idProducto);
      if (productosVistos.has(idProd)) continue;
      productosVistos.add(idProd);
      pendientes.push(fila);
    }
    const enviadas = await conexion.query(
      `SELECT r.id_resena AS idResena, r.id_pedido AS idPedido,
              r.id_producto AS idProducto,
              r.calificacion, r.comentario, r.fecha, pr.nombre AS producto,
              (SELECT pi.url FROM producto_imagenes pi
               WHERE pi.id_producto = pr.id_producto
               ORDER BY pi.orden ASC LIMIT 1) AS productoImagen,
              e.nombre AS empresa, e.logo_url AS empresaLogo
       FROM resenas r
       INNER JOIN pedidos p ON p.id_pedido = r.id_pedido
       INNER JOIN productos pr ON pr.id_producto = r.id_producto
       INNER JOIN empresas e ON e.id_empresa = p.id_empresa
       WHERE r.id_cliente = ? AND p.id_usuario = ? AND r.activo = 1
       ORDER BY r.fecha DESC`,
      [id_cliente, id_cliente],
    );

    const pendientesEntrega = await conexion.query(
      `SELECT p.id_pedido AS idPedido,
              COALESCE(p.fecha_entrega, p.fecha_pedido) AS fecha,
              e.nombre AS empresa, e.logo_url AS empresaLogo,
              COALESCE(d.direccion_texto, '') AS direccion,
              TRIM(CONCAT(COALESCE(prov.nombre, ''), ' ', COALESCE(prov.apellido, ''))) AS repartidor,
              (SELECT COUNT(*) FROM detalle_pedido dp WHERE dp.id_pedido = p.id_pedido) AS totalItems,
              p.total
       FROM pedidos p
       INNER JOIN estados_pedido ep ON ep.id_estado = p.id_estado
       INNER JOIN empresas e ON e.id_empresa = p.id_empresa
       LEFT JOIN direcciones d ON d.id_direccion = p.id_direccion
       LEFT JOIN asignacion_pedido ap ON ap.id_pedido = p.id_pedido
       LEFT JOIN usuarios prov ON prov.id_usuario = ap.id_proveedor
       WHERE p.id_usuario = ? AND ep.nombre_estado = 'Entregado'
         AND NOT EXISTS (
           SELECT 1 FROM resenas_entrega re
           WHERE re.id_pedido = p.id_pedido AND re.activo = 1
         )
       ORDER BY COALESCE(p.fecha_entrega, p.fecha_pedido) DESC`,
      [id_cliente],
    );

    const enviadasEntrega = await conexion.query(
      `SELECT re.id_resena_entrega AS idResena, re.id_pedido AS idPedido,
              re.calificacion, re.puntualidad, re.trato, re.comentario, re.fecha,
              e.nombre AS empresa, e.logo_url AS empresaLogo,
              COALESCE(d.direccion_texto, '') AS direccion,
              TRIM(CONCAT(COALESCE(prov.nombre, ''), ' ', COALESCE(prov.apellido, ''))) AS repartidor
       FROM resenas_entrega re
       INNER JOIN pedidos p ON p.id_pedido = re.id_pedido
       INNER JOIN empresas e ON e.id_empresa = re.id_empresa
       LEFT JOIN direcciones d ON d.id_direccion = p.id_direccion
       LEFT JOIN usuarios prov ON prov.id_usuario = re.id_proveedor
       WHERE re.id_cliente = ? AND p.id_usuario = ? AND re.activo = 1
       ORDER BY re.fecha DESC`,
      [id_cliente, id_cliente],
    );

    return { pendientes, enviadas, pendientesEntrega, enviadasEntrega };
  }

  static async Crear(
    id_cliente: number,
    id_pedido: number,
    id_producto: number,
    calificacion: number,
    comentario?: string,
  ) {
    const [pedido] = await conexion.query(
      `SELECT p.id_pedido
       FROM pedidos p
       INNER JOIN estados_pedido ep ON ep.id_estado = p.id_estado
       INNER JOIN detalle_pedido dp ON dp.id_pedido = p.id_pedido
       WHERE p.id_pedido = ? AND p.id_usuario = ?
         AND dp.id_producto = ? AND ep.nombre_estado = 'Entregado'`,
      [id_pedido, id_cliente, id_producto],
    );
    if (!pedido) {
      return {
        success: false,
        message: "Solo puedes reseñar productos de tus pedidos entregados",
      };
    }
    const [existente] = await conexion.query(
      `SELECT id_resena, activo FROM resenas
       WHERE id_cliente = ? AND id_producto = ?
       ORDER BY activo DESC, fecha DESC
       LIMIT 1`,
      [id_cliente, id_producto],
    );
    if (existente) {
      if (Number(existente.activo) === 0) {
        await conexion.execute(
          `UPDATE resenas
           SET id_pedido = ?, calificacion = ?, comentario = ?, fecha = CURRENT_TIMESTAMP, activo = 1
           WHERE id_resena = ?`,
          [id_pedido, calificacion, comentario ?? null, existente.id_resena],
        );
        return { success: true, message: "Reseña creada correctamente" };
      }
      return {
        success: false,
        message: "Ya calificaste este producto. Puedes editar tu reseña desde Enviadas.",
      };
    }

    await conexion.execute(
      `INSERT INTO resenas
         (id_pedido, id_cliente, id_producto, calificacion, comentario, fecha, activo)
       VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP, 1)`,
      [id_pedido, id_cliente, id_producto, calificacion, comentario ?? null],
    );
    return { success: true, message: "Reseña creada correctamente" };
  }

  static async CrearEntrega(
    id_cliente: number,
    id_pedido: number,
    datos: {
      calificacion: number;
      puntualidad?: number | null;
      trato?: number | null;
      comentario?: string;
    },
  ) {
    await this.asegurarTablaEntrega();

    const [pedido] = await conexion.query(
      `SELECT p.id_pedido, p.id_empresa, ap.id_proveedor
       FROM pedidos p
       INNER JOIN estados_pedido ep ON ep.id_estado = p.id_estado
       LEFT JOIN asignacion_pedido ap ON ap.id_pedido = p.id_pedido
       WHERE p.id_pedido = ? AND p.id_usuario = ? AND ep.nombre_estado = 'Entregado'`,
      [id_pedido, id_cliente],
    );
    if (!pedido) {
      return {
        success: false,
        message: "Solo puedes calificar la entrega de tus pedidos entregados",
      };
    }

    const [existente] = await conexion.query(
      `SELECT id_resena_entrega, activo FROM resenas_entrega WHERE id_pedido = ?`,
      [id_pedido],
    );
    if (existente) {
      if (Number(existente.activo) === 0) {
        await conexion.execute(
          `UPDATE resenas_entrega
           SET calificacion = ?, puntualidad = ?, trato = ?, comentario = ?,
               fecha = CURRENT_TIMESTAMP, activo = 1
           WHERE id_resena_entrega = ?`,
          [
            datos.calificacion,
            datos.puntualidad ?? null,
            datos.trato ?? null,
            datos.comentario ?? null,
            existente.id_resena_entrega,
          ],
        );
        return { success: true, message: "Reseña de entrega creada correctamente" };
      }
      return {
        success: false,
        message: "Ya existe una reseña de entrega para este pedido",
      };
    }

    await conexion.execute(
      `INSERT INTO resenas_entrega
         (id_pedido, id_cliente, id_empresa, id_proveedor, calificacion, puntualidad, trato, comentario, fecha, activo)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, 1)`,
      [
        id_pedido,
        id_cliente,
        pedido.id_empresa,
        pedido.id_proveedor ?? null,
        datos.calificacion,
        datos.puntualidad ?? null,
        datos.trato ?? null,
        datos.comentario ?? null,
      ],
    );
    return { success: true, message: "Reseña de entrega creada correctamente" };
  }

  static async EditarEntrega(
    id_cliente: number,
    id_resena_entrega: number,
    datos: ResenaEntregaData,
  ) {
    await this.asegurarTablaEntrega();
    const [resena] = await conexion.query(
      `SELECT id_resena_entrega FROM resenas_entrega
       WHERE id_resena_entrega = ? AND id_cliente = ? AND activo = 1`,
      [id_resena_entrega, id_cliente],
    );
    if (!resena) {
      return { success: false, message: "Reseña de entrega no encontrada" };
    }

    const campos: string[] = [];
    const valores: unknown[] = [];
    if (datos.calificacion !== undefined) {
      campos.push("calificacion = ?");
      valores.push(datos.calificacion);
    }
    if (datos.puntualidad !== undefined) {
      campos.push("puntualidad = ?");
      valores.push(datos.puntualidad);
    }
    if (datos.trato !== undefined) {
      campos.push("trato = ?");
      valores.push(datos.trato);
    }
    if (datos.comentario !== undefined) {
      campos.push("comentario = ?");
      valores.push(datos.comentario);
    }
    if (campos.length === 0) {
      return { success: false, message: "No hay datos para actualizar" };
    }

    valores.push(id_resena_entrega, id_cliente);
    await conexion.execute(
      `UPDATE resenas_entrega SET ${campos.join(", ")}
       WHERE id_resena_entrega = ? AND id_cliente = ?`,
      valores,
    );
    return { success: true, message: "Reseña de entrega actualizada correctamente" };
  }

  static async DesactivarEntrega(
    id_cliente: number,
    id_resena_entrega: number,
  ) {
    await this.asegurarTablaEntrega();
    const result = await conexion.execute(
      `UPDATE resenas_entrega SET activo = 0
       WHERE id_resena_entrega = ? AND id_cliente = ? AND activo = 1`,
      [id_resena_entrega, id_cliente],
    );
    return Number(result.affectedRows ?? 0) > 0;
  }

  static async Editar(
    id_cliente: number,
    id_resena: number,
    datos: ResenaData,
  ) {
    const [resena] = await conexion.query(
      `SELECT id_resena FROM resenas
       WHERE id_resena = ? AND id_cliente = ?`,
      [id_resena, id_cliente],
    );
    if (!resena) return { success: false, message: "Reseña no encontrada" };

    const campos: string[] = [];
    const valores: unknown[] = [];
    if (datos.calificacion !== undefined) {
      campos.push("calificacion = ?");
      valores.push(datos.calificacion);
    }
    if (datos.comentario !== undefined) {
      campos.push("comentario = ?");
      valores.push(datos.comentario);
    }
    if (campos.length === 0) {
      return { success: false, message: "No hay datos para actualizar" };
    }
    valores.push(id_resena, id_cliente);
    await conexion.execute(
      `UPDATE resenas SET ${campos.join(", ")}
       WHERE id_resena = ? AND id_cliente = ?`,
      valores,
    );
    return { success: true, message: "Reseña actualizada correctamente" };
  }

  static async Desactivar(id_cliente: number, id_resena: number) {
    const result = await conexion.execute(
      `UPDATE resenas SET activo = 0
       WHERE id_resena = ? AND id_cliente = ? AND activo = 1`,
      [id_resena, id_cliente],
    );
    return Number(result.affectedRows ?? 0) > 0;
  }
}
