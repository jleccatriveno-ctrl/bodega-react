function Producto({ foto ,nombre, precio}) {
    return (
        <article className="producto">
            <span className="foto">{foto}</span>
            <h3>{nombre}</h3>
            <p className="categoria">Panadería</p>
            <p className="precio">{precio}</p>
        </article>
    );
}

export default Producto;