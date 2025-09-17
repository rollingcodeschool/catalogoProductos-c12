import { Button, Table } from "react-bootstrap";
import ItemProducto from "./producto/ItemProducto";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import {
  listarProductos,
  listarProductosPaginados,
} from "../../helpers/queries";
import Swal from "sweetalert2";

const Administrador = () => {
  const [listaProductos, setListaProductos] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPage, setTotalPage] = useState(1);

  useEffect(() => {
    obtenerProductos();
  }, [page]);

  const obtenerProductos = async () => {
    const respuesta = await listarProductosPaginados(page, limit);
    if (respuesta.status === 200) {
      const datos = await respuesta.json();
      console.log(datos);
      setListaProductos(datos.productos);
      setTotalPage(datos.totalPaginas);
    } else {
      Swal.fire({
        title: "Error",
        text: "Ocurrio un error al obtener la lista de productos",
        icon: "error",
      });
    }
  };

  return (
    <section className="container mainSection">
      <div className="d-flex justify-content-between align-items-center mt-5">
        <h1 className="display-4 ">Productos disponibles</h1>
        <div>
          <Link className="btn btn-primary me-2" to={"/administrador/crear"}>
            <i className="bi bi-file-earmark-plus"></i>
          </Link>
        </div>
      </div>
      <hr />
      <Table responsive striped bordered hover>
        <thead>
          <tr className="text-center">
            <th>#</th>
            <th>Producto</th>
            <th>Precio</th>
            <th>URL de Imagen</th>
            <th>Categoria</th>
            <th>Opciones</th>
          </tr>
        </thead>
        <tbody>
          {listaProductos.map((producto, indice) => (
            <ItemProducto
              key={producto._id}
              producto={producto}
              fila={(page - 1) * limit + indice + 1}
              setListaProductos={setListaProductos}
              page={page}
              limit={limit}
            ></ItemProducto>
          ))}
          {/* (page -1) * limit + indice + 1  */}
          {/* (2 -1) * 10 + 0 + 1  */}
        </tbody>
      </Table>
      {/* componente de paginacion */}
      <div className="d-flex justify-content-center align-items-center mb-4">
        <Button
          variant="secondary"
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
        >
          Anterior
        </Button>
        <span className="mx-3">
          Página {page} de {totalPage}
        </span>
        <Button
          variant="secondary"
          onClick={() => setPage((prev) => Math.min(prev + 1, totalPage))}
        >
          Siguiente
        </Button>
      </div>
    </section>
  );
};

export default Administrador;
