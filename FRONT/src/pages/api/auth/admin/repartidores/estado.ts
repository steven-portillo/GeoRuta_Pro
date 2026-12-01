import type { APIRoute } from 'astro';
import { llamarBackend, obtenerToken } from '../../../../../lib/Backend';

export const PATCH: APIRoute = async ({ request, cookies }) => {
  try {
    const token = obtenerToken(cookies);
    if (!token) {
      return new Response(
        JSON.stringify({ success: false, message: 'No autorizado' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const cuerpo = await request.json();
    const id = Number(cuerpo.id);
    const estado = Number(cuerpo.estado);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return new Response(
        JSON.stringify({ success: false, message: 'ID de repartidor inválido' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    if (![0, 1].includes(estado)) {
      return new Response(
        JSON.stringify({ success: false, message: 'Estado inválido (debe ser 0 o 1)' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const respuesta = await llamarBackend(`/api/admin/proveedores/${id}/estado`, {
      metodo: 'PATCH',
      cuerpo: { estado },
      token,
    });

    return new Response(JSON.stringify(respuesta.datos), {
      status: respuesta.status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ success: false, message: 'Error al cambiar el estado del repartidor' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
