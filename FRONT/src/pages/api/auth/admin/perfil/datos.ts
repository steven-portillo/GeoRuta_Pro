import type { APIRoute } from 'astro';
import { llamarBackend, obtenerToken } from '../../../../../lib/Backend';

export const GET: APIRoute = async ({ cookies }) => {
  try {
    const token = obtenerToken(cookies);

    if (!token) {
      return new Response(
        JSON.stringify({ success: false, message: 'No autorizado' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const respuesta = await llamarBackend('/api/perfil', { token });

    return new Response(JSON.stringify(respuesta.datos), {
      status: respuesta.status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ success: false, message: 'Error al obtener el perfil' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};

const guardarDatos: APIRoute = async ({ request, cookies }) => {
  try {
    const token = obtenerToken(cookies);

    if (!token) {
      return new Response(
        JSON.stringify({ success: false, message: 'No autorizado' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const tipoContenido = request.headers.get('content-type') ?? '';
    const datos = tipoContenido.includes('application/json')
      ? await request.json()
      : await request.formData();
    const datosPersonales = new FormData();
    const camposPersonales = ['nombre', 'apellido', 'email', 'foto'];
    for (const campo of camposPersonales) {
      const valor = datos instanceof FormData ? datos.get(campo) : datos[campo];
      if (valor !== undefined && valor !== null && valor !== '') {
        datosPersonales.set(campo, valor);
      }
    }
    const telefonoPersonal = datos instanceof FormData ? datos.get('telefono') : datos['telefono'];
    if (telefonoPersonal !== undefined && telefonoPersonal !== null) {
      datosPersonales.set('telefono', String(telefonoPersonal));
    }
    const respuestaPerfil = datosPersonales.keys().next().done
      ? { status: 200, datos: { success: true, message: '' } }
      : await llamarBackend('/api/perfil', {
        metodo: 'PUT',
        cuerpo: datosPersonales,
        token,
      });

    const cuerpo = datos instanceof FormData ? {} : datos;
    const nombreEmpresa = String(cuerpo.empresaNombre ?? '').trim();
    const descripcionEmpresa = String(cuerpo.empresaDesc ?? '').trim();
    const tieneTelEmpresa = Object.prototype.hasOwnProperty.call(cuerpo, 'empresaTelefono');
    const telefonoEmpresa = tieneTelEmpresa ? String(cuerpo.empresaTelefono ?? '').trim() : undefined;
    if (!respuestaPerfil.datos.success) {
      return new Response(JSON.stringify(respuestaPerfil.datos), {
        status: respuestaPerfil.status,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (nombreEmpresa || descripcionEmpresa || tieneTelEmpresa) {
      const formEmpresa = new FormData();
      if (nombreEmpresa) formEmpresa.set('nombre', nombreEmpresa);
      if (descripcionEmpresa || nombreEmpresa) formEmpresa.set('descripcion', descripcionEmpresa);
      if (tieneTelEmpresa) formEmpresa.set('telefono', telefonoEmpresa ?? '');
      const respuestaEmpresa = await llamarBackend('/api/admin/empresa', {
        metodo: 'PUT',
        cuerpo: formEmpresa,
        token,
      });
      if (!respuestaEmpresa.datos.success) {
        return new Response(JSON.stringify({
          success: false,
          message: `${respuestaEmpresa.datos.message ?? 'No se pudo actualizar la empresa'}`,
        }), {
          status: respuestaEmpresa.status,
          headers: { 'Content-Type': 'application/json' },
        });
      }
    }

    return new Response(JSON.stringify({
      success: true,
      message: nombreEmpresa || descripcionEmpresa || tieneTelEmpresa
        ? 'Perfil y datos de la empresa actualizados correctamente'
        : respuestaPerfil.datos.message,
    }), {
      status: respuestaPerfil.status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ success: false, message: 'Error al editar el perfil' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};

export const POST = guardarDatos;
export const PUT = guardarDatos;