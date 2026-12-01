// src/pages/api/auth/perfil/password.ts
// Proxy BFF compartido para todos los roles: PATCH /api/perfil/password
import type { APIRoute } from 'astro';
import { llamarBackend, obtenerToken } from '../../../../lib/Backend';

export const PATCH: APIRoute = async ({ request, cookies }) => {
  const token = obtenerToken(cookies);
  if (!token) {
    return new Response(JSON.stringify({ success: false, message: 'Sesión no válida' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const cuerpo = await request.json();
  const respuesta = await llamarBackend('/api/perfil/password', {
    metodo: 'PATCH',
    cuerpo,
    token,
  });

  return new Response(JSON.stringify(respuesta.datos), {
    status: respuesta.status,
    headers: { 'Content-Type': 'application/json' },
  });
};
