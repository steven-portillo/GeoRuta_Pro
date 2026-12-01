import { conexion } from "../conexion.ts";
import { eliminarArchivo } from "../../Helpers/archivos.ts";

interface EditarEmpresaData {
  nombre?: string;
  descripcion?: string;
  telefono?: string | null;
  logo_url?: string;
  color_primario?: string;
  color_acento?: string;
}

let columnaTelefonoEmpresaAsegurada = false;

export class EmpresaPerfil {
  static async AsegurarColumnaTelefono() {
    if (columnaTelefonoEmpresaAsegurada) return;
    try {
      const [col] = await conexion.query(
        `SELECT COLUMN_NAME
         FROM INFORMATION_SCHEMA.COLUMNS
         WHERE TABLE_SCHEMA = DATABASE()
           AND TABLE_NAME = 'empresas'
           AND COLUMN_NAME = 'telefono'
         LIMIT 1`,
      );
      if (!col) {
        await conexion.execute(
          `ALTER TABLE empresas ADD COLUMN telefono VARCHAR(25) NULL AFTER descripcion`,
        );
      }
      columnaTelefonoEmpresaAsegurada = true;
    } catch (error) {
      console.error("No se pudo verificar/crear columna empresas.telefono:", error);
    }
  }

  static async Obtener(id_empresa: number) {
    await EmpresaPerfil.AsegurarColumnaTelefono();
    const [empresa] = await conexion.query(
      `SELECT id_empresa, nombre, descripcion, telefono, logo_url, color_primario, color_acento
       FROM empresas WHERE id_empresa = ?`,
      [id_empresa],
    );
    if (!empresa) return null;
    return {
      ...empresa,
      telefono: empresa.telefono ?? "",
    };
  }

  static async Editar(id_empresa: number, datos: EditarEmpresaData) {
    await EmpresaPerfil.AsegurarColumnaTelefono();
    if (datos.telefono) {
      const digitos = datos.telefono.replace(/\D/g, "");
      if (digitos.length >= 7) {
        const [telExistente] = await conexion.query(
          `SELECT id_empresa FROM empresas
           WHERE telefono IS NOT NULL AND telefono != ''
             AND REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(telefono, ' ', ''), '-', ''), '+', ''), '(', ''), ')', '') = ?
             AND id_empresa != ?
           LIMIT 1`,
          [digitos, id_empresa],
        );
        if (telExistente) {
          return {
            success: false,
            message: "Este número de teléfono ya está registrado en otra empresa",
          };
        }
      }
    }

    const campos: string[] = [];
    const valores: unknown[] = [];

    if (datos.nombre) {
      campos.push("nombre = ?");
      valores.push(datos.nombre);
    }
    if (datos.descripcion !== undefined) {
      campos.push("descripcion = ?");
      valores.push(datos.descripcion);
    }
    if (datos.telefono !== undefined) {
      campos.push("telefono = ?");
      valores.push(datos.telefono ? datos.telefono : null);
    }
    if (datos.color_primario) {
      campos.push("color_primario = ?");
      valores.push(datos.color_primario);
    }
    if (datos.color_acento) {
      campos.push("color_acento = ?");
      valores.push(datos.color_acento);
    }

    let logoAnterior: string | null = null;
    if (datos.logo_url) {
      const [actual] = await conexion.query(
        `SELECT logo_url FROM empresas WHERE id_empresa = ?`,
        [id_empresa],
      );
      logoAnterior = actual?.logo_url ?? null;
      campos.push("logo_url = ?");
      valores.push(datos.logo_url);
    }

    if (campos.length === 0) {
      return { success: false, message: "No hay datos para actualizar" };
    }

    valores.push(id_empresa);
    await conexion.execute(
      `UPDATE empresas SET ${campos.join(", ")} WHERE id_empresa = ?`,
      valores,
    );

    if (logoAnterior) {
      await eliminarArchivo(logoAnterior);
    }

    return { success: true, message: "Empresa actualizada correctamente" };
  }

  static async EliminarLogo(id_empresa: number) {
    const [empresa] = await conexion.query(
      `SELECT logo_url FROM empresas WHERE id_empresa = ?`,
      [id_empresa],
    );
    if (!empresa?.logo_url) {
      return { success: false, message: "No hay logo para eliminar" };
    }

    await conexion.execute(
      `UPDATE empresas SET logo_url = NULL WHERE id_empresa = ?`,
      [id_empresa],
    );
    await eliminarArchivo(empresa.logo_url);

    return { success: true, message: "Logo eliminado" };
  }
}
