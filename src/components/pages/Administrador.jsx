import { Button, Table } from "react-bootstrap";
import ItemProducto from "./producto/ItemProducto";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { listarProductos, listarProductosPaginados } from "../../helpers/queries";
import Swal from "sweetalert2";

const Administrador = () => {
  const [listaProductos, setListaProductos] = useState([]);
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [totalPage, setTotalPage] = useState(1)
 
 
  useEffect(() => {
    obtenerProductos();
  }, []);

  const obtenerProductos = async () => {
    const respuesta = await listarProductosPaginados(page,limit);
    if (respuesta.status === 200) {
      const datos = await respuesta.json();
      console.log(datos)
      setListaProductos(datos.productos);
      setTotalPage(datos.totalPaginas)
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
              fila={indice + 1}
              setListaProductos={setListaProductos}
            ></ItemProducto>
          ))}
        </tbody>
      </Table>
      {/* componente de paginacion */}
      <div className="d-flex justify-content-center">
          <Button variant="secondary">Anterior</Button>
          <Button variant="">1</Button>
          
          <Button variant="secondary">Siguiente</Button>
      </div>
    </section>
  );
};

export default Administrador;
