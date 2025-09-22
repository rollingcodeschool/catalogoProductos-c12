// GET
const urlProductos = import.meta.env.VITE_API_PRODUCTOS;
const urlUsuarios = import.meta.env.VITE_API_USUARIOS;

export const listarProductos = async () => {
  try {
    const respuesta = await fetch(urlProductos);
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};
export const obtenerProducto = async (id) => {
  try {
    const respuesta = await fetch(urlProductos + `/${id}`);
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};
// post
export const crearProducto = async (productoNuevo) => {
  try {
    const datosFormulario = new FormData();
    datosFormulario.append('nombreProducto', productoNuevo.nombreProducto)
    datosFormulario.append('precio', productoNuevo.precio)
    datosFormulario.append('categoria', productoNuevo.categoria)
    datosFormulario.append('descripcion_breve', productoNuevo.descripcion_breve)
    datosFormulario.append('descripcion_amplia', productoNuevo.descripcion_amplia)
    datosFormulario.append('imagen', productoNuevo.imagen)

    const respuesta = await fetch(urlProductos, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-token": JSON.parse(sessionStorage.getItem("userKey")).token,
      },
      body: datosFormulario,
    });
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};
export const borrarProducto = async (id) => {
  try {
    const respuesta = await fetch(urlProductos + `/${id}`, {
      method: "DELETE",
      headers: {
        "x-token": JSON.parse(sessionStorage.getItem("userKey")).token,
      },
    });
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};
export const editarProducto = async (productoEditado, id) => {
  try {
    const datosFormulario = new FormData();
    datosFormulario.append('nombreProducto', productoNuevo.nombreProducto)
    datosFormulario.append('precio', productoNuevo.precio)
    datosFormulario.append('categoria', productoNuevo.categoria)
    datosFormulario.append('descripcion_breve', productoNuevo.descripcion_breve)
    datosFormulario.append('descripcion_amplia', productoNuevo.descripcion_amplia)
    if(productoEditado.imagen instanceof File){
      datosFormulario.append('imagen', productoEditado.imagen)
    }
   
    datosFormulario.append('imagen', productoNuevo.imagen)

    const respuesta = await fetch(urlProductos + `/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-token": JSON.parse(sessionStorage.getItem("userKey")).token,
      },
      body: datosFormulario,
    });
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};

//login
export const login = async (usuario) => {
  try {
    const respuesta = await fetch(urlUsuarios + "/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(usuario),
    });
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const listarProductosPaginados = async (pagina = 1, limite = 10) => {
  try {
    const respuesta = await fetch(`${urlProductos}/paginacion?pagina=${pagina}&limite=${limite}`);
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};
