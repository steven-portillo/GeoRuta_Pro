// src/pages/api/auth/cliente/resenas.ts
// proxy BFF: GET/POST/PATCH/DELETE para reseñas de productos y de entrega de pedidos
import type { APIRoute } from 'astro';
import { llamarBackend, obtenerToken } from '../../../../lib/Backend';

export const GET: APIRoute = async ({ cookies }) => {
  const token = obtenerToken(cookies);
  const respuesta = await llamarBackend('/cliente/resenas', { token });

  return new Response(JSON.stringify(respuesta.datos), {
    status: respuesta.status,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request, cookies }) => {
  const token = obtenerToken(cookies);
  const cuerpo = (await request.json()) as Record<string, unknown>;

  if (cuerpo.tipo === 'entrega') {
    const idPedido = Number(cuerpo.idPedido ?? cuerpo.id_pedido);
    const respuesta = await llamarBackend(`/api/cliente/pedidos/${idPedido}/resena-entrega`, {
      metodo: 'POST',
      cuerpo: {
        calificacion: cuerpo.calificacion,
        puntualidad: cuerpo.puntualidad ?? null,
        trato: cuerpo.trato ?? null,
        comentario: cuerpo.comentario,
      },
      token,
    });
    return new Response(JSON.stringify(respuesta.datos), {
      status: respuesta.status,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const respuesta = await llamarBackend('/cliente/resenas', { metodo: 'POST', cuerpo, token });
  return new Response(JSON.stringify(respuesta.datos), {
    status: respuesta.status,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const PATCH: APIRoute = async ({ request, cookies }) => {
  const token = obtenerToken(cookies);
  const cuerpo = (await request.json()) as Record<string, unknown>;
  const idResena = Number(cuerpo.idResena ?? cuerpo.id_resena ?? cuerpo.id);

  if (cuerpo.tipo === 'entrega') {
    const respuesta = await llamarBackend(`/api/cliente/resenas-entrega/${idResena}`, {
      metodo: 'PATCH',
      cuerpo: {
        calificacion: cuerpo.calificacion,
        puntualidad: cuerpo.puntualidad ?? null,
        trato: cuerpo.trato ?? null,
        comentario: cuerpo.comentario ?? null,
      },
      token,
    });
    return new Response(JSON.stringify(respuesta.datos), {
      status: respuesta.status,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const respuesta = await llamarBackend(`/api/cliente/resenas/${idResena}`, {
    metodo: 'PATCH',
    cuerpo: {
      calificacion: cuerpo.calificacion,
      comentario: cuerpo.comentario ?? null,
    },
    token,
  });
  return new Response(JSON.stringify(respuesta.datos), {
    status: respuesta.status,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const DELETE: APIRoute = async ({ request, cookies }) => {
  const token = obtenerToken(cookies);
  const cuerpo = (await request.json()) as Record<string, unknown>;
  const idResena = Number(cuerpo.idResena ?? cuerpo.id_resena ?? cuerpo.id);

  const ruta = cuerpo.tipo === 'entrega'
    ? `/api/cliente/resenas-entrega/${idResena}`
    : `/api/cliente/resenas/${idResena}`;

  const respuesta = await llamarBackend(ruta, { metodo: 'DELETE', token });
  return new Response(JSON.stringify(respuesta.datos), {
    status: respuesta.status,
    headers: { 'Content-Type': 'application/json' },
  });
};
