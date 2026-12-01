import { Context, RouterContext } from "../../Dependencies/dependencias.ts";
import { ResenaCliente } from "../../Model/Cliente/ResenaModel.ts";

function idCliente(ctx: Context): number {
  return Number((ctx.state.user as { sub?: string }).sub);
}

export const listarResenasCliente = async (ctx: Context) => {
  try {
    const { pendientes, enviadas, pendientesEntrega, enviadasEntrega } =
      await ResenaCliente.Listar(idCliente(ctx));
    ctx.response.status = 200;
    ctx.response.body = {
      success: true,
      pendientes,
      enviadas,
      pendientesEntrega,
      enviadasEntrega,
    };
  } catch (error) {
    console.error("Error listar reseñas de cliente:", error);
    ctx.response.status = 500;
    ctx.response.body = {
      success: false,
      message: "No fue posible cargar las reseñas",
    };
  }
};

export const crearResenaCliente = async (
  ctx: RouterContext<"/api/cliente/pedidos/:id/resenas">,
) => {
  try {
    const id_pedido = Number(ctx.params.id);
    const body = await ctx.request.body.json();
    const id_producto = Number(body.id_producto);
    const calificacion = Number(body.calificacion);
    const comentario = body.comentario === undefined || body.comentario === null
      ? undefined
      : String(body.comentario).trim();
    if (
      !Number.isSafeInteger(id_pedido) || id_pedido <= 0 ||
      !Number.isSafeInteger(id_producto) || id_producto <= 0 ||
      !Number.isInteger(calificacion) || calificacion < 1 || calificacion > 5 ||
      (comentario !== undefined && comentario.length > 2000)
    ) {
      ctx.response.status = 400;
      ctx.response.body = {
        success: false,
        message: "Datos de reseña inválidos",
      };
      return;
    }
    const resultado = await ResenaCliente.Crear(
      idCliente(ctx),
      id_pedido,
      id_producto,
      calificacion,
      comentario || undefined,
    );
    ctx.response.status = resultado.success ? 201 : 400;
    ctx.response.body = resultado;
  } catch (error) {
    console.error("Error crear reseña de cliente:", error);
    ctx.response.status = 500;
    ctx.response.body = {
      success: false,
      message: "Error interno del servidor",
    };
  }
};

export const editarResenaCliente = async (
  ctx: RouterContext<"/api/cliente/resenas/:id">,
) => {
  try {
    const id_resena = Number(ctx.params.id);
    const body = await ctx.request.body.json();
    const calificacion = body.calificacion === undefined
      ? undefined
      : Number(body.calificacion);
    const comentario = body.comentario === undefined
      ? undefined
      : body.comentario === null
      ? null
      : String(body.comentario).trim();
    if (
      !Number.isSafeInteger(id_resena) || id_resena <= 0 ||
      (calificacion !== undefined &&
        (!Number.isInteger(calificacion) || calificacion < 1 ||
          calificacion > 5)) ||
      (comentario !== undefined && comentario !== null &&
        comentario.length > 2000)
    ) {
      ctx.response.status = 400;
      ctx.response.body = {
        success: false,
        message: "Datos de reseña inválidos",
      };
      return;
    }
    const resultado = await ResenaCliente.Editar(
      idCliente(ctx),
      id_resena,
      { calificacion, comentario },
    );
    ctx.response.status = resultado.success ? 200 : 400;
    ctx.response.body = resultado;
  } catch (error) {
    console.error("Error editar reseña de cliente:", error);
    ctx.response.status = 500;
    ctx.response.body = {
      success: false,
      message: "Error interno del servidor",
    };
  }
};

export const desactivarResenaCliente = async (
  ctx: RouterContext<"/api/cliente/resenas/:id">,
) => {
  try {
    const id_resena = Number(ctx.params.id);
    if (!Number.isSafeInteger(id_resena) || id_resena <= 0) {
      ctx.response.status = 400;
      ctx.response.body = { success: false, message: "ID de reseña inválido" };
      return;
    }
    const desactivada = await ResenaCliente.Desactivar(
      idCliente(ctx),
      id_resena,
    );
    ctx.response.status = desactivada ? 200 : 404;
    ctx.response.body = desactivada
      ? { success: true, message: "Reseña desactivada correctamente" }
      : { success: false, message: "Reseña no encontrada o ya desactivada" };
  } catch (error) {
    console.error("Error desactivar reseña de cliente:", error);
    ctx.response.status = 500;
    ctx.response.body = {
      success: false,
      message: "Error interno del servidor",
    };
  }
};

function validarEstrellaOpcional(valor: unknown): number | null | "invalido" {
  if (valor === undefined || valor === null || valor === "") return null;
  const num = Number(valor);
  if (!Number.isInteger(num) || num < 1 || num > 5) return "invalido";
  return num;
}

export const crearResenaEntregaCliente = async (
  ctx: RouterContext<"/api/cliente/pedidos/:id/resena-entrega">,
) => {
  try {
    const id_pedido = Number(ctx.params.id);
    const body = await ctx.request.body.json();
    const calificacion = Number(body.calificacion);
    const puntualidad = validarEstrellaOpcional(body.puntualidad);
    const trato = validarEstrellaOpcional(body.trato);
    const comentario = body.comentario === undefined || body.comentario === null
      ? undefined
      : String(body.comentario).trim();

    if (
      !Number.isSafeInteger(id_pedido) || id_pedido <= 0 ||
      !Number.isInteger(calificacion) || calificacion < 1 || calificacion > 5 ||
      puntualidad === "invalido" || trato === "invalido" ||
      (comentario !== undefined && comentario.length > 2000)
    ) {
      ctx.response.status = 400;
      ctx.response.body = {
        success: false,
        message: "Datos de reseña de entrega inválidos",
      };
      return;
    }

    const resultado = await ResenaCliente.CrearEntrega(
      idCliente(ctx),
      id_pedido,
      {
        calificacion,
        puntualidad,
        trato,
        comentario: comentario || undefined,
      },
    );
    ctx.response.status = resultado.success ? 201 : 400;
    ctx.response.body = resultado;
  } catch (error) {
    console.error("Error crear reseña de entrega:", error);
    ctx.response.status = 500;
    ctx.response.body = {
      success: false,
      message: "Error interno del servidor",
    };
  }
};

export const editarResenaEntregaCliente = async (
  ctx: RouterContext<"/api/cliente/resenas-entrega/:id">,
) => {
  try {
    const id_resena = Number(ctx.params.id);
    const body = await ctx.request.body.json();
    const calificacion = body.calificacion === undefined
      ? undefined
      : Number(body.calificacion);
    const puntualidad = body.puntualidad === undefined
      ? undefined
      : validarEstrellaOpcional(body.puntualidad);
    const trato = body.trato === undefined
      ? undefined
      : validarEstrellaOpcional(body.trato);
    const comentario = body.comentario === undefined
      ? undefined
      : body.comentario === null
      ? null
      : String(body.comentario).trim();

    if (
      !Number.isSafeInteger(id_resena) || id_resena <= 0 ||
      (calificacion !== undefined &&
        (!Number.isInteger(calificacion) || calificacion < 1 ||
          calificacion > 5)) ||
      puntualidad === "invalido" || trato === "invalido" ||
      (comentario !== undefined && comentario !== null &&
        comentario.length > 2000)
    ) {
      ctx.response.status = 400;
      ctx.response.body = {
        success: false,
        message: "Datos de reseña de entrega inválidos",
      };
      return;
    }

    const resultado = await ResenaCliente.EditarEntrega(
      idCliente(ctx),
      id_resena,
      { calificacion, puntualidad, trato, comentario },
    );
    ctx.response.status = resultado.success ? 200 : 400;
    ctx.response.body = resultado;
  } catch (error) {
    console.error("Error editar reseña de entrega:", error);
    ctx.response.status = 500;
    ctx.response.body = {
      success: false,
      message: "Error interno del servidor",
    };
  }
};

export const desactivarResenaEntregaCliente = async (
  ctx: RouterContext<"/api/cliente/resenas-entrega/:id">,
) => {
  try {
    const id_resena = Number(ctx.params.id);
    if (!Number.isSafeInteger(id_resena) || id_resena <= 0) {
      ctx.response.status = 400;
      ctx.response.body = { success: false, message: "ID de reseña inválido" };
      return;
    }
    const desactivada = await ResenaCliente.DesactivarEntrega(
      idCliente(ctx),
      id_resena,
    );
    ctx.response.status = desactivada ? 200 : 404;
    ctx.response.body = desactivada
      ? { success: true, message: "Reseña de entrega eliminada correctamente" }
      : { success: false, message: "Reseña de entrega no encontrada" };
  } catch (error) {
    console.error("Error desactivar reseña de entrega:", error);
    ctx.response.status = 500;
    ctx.response.body = {
      success: false,
      message: "Error interno del servidor",
    };
  }
};
