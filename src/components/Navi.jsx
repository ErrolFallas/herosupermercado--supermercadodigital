import React from 'react'
import { useState } from 'react' /* obligatorio para usar Hook del tipo useState, permite renderizar otra vez, tras cada cambio en la experiencia del usuario */
import { Link, useNavigate } from 'react-router-dom';

function Navi() {

    const navigate = useNavigate()

    const [userLogeado, setUserLogeado] = useState(
        JSON.parse(localStorage.getItem("usuarioLogueado"))
    )

    const cerrarSesion = () => {
        localStorage.removeItem("usuarioLogueado")
        setUserLogeado(null) /* actualizar nav tras cerrarSesion, perfecto si estas en home y cierras seccion, se espera que sigas en home, pero la nav debe cambiar */
        navigate("/") // redirige al login 
    }


    let contenidoNav
    if (userLogeado) {
        if (userLogeado.rol === "Admin") {
            contenidoNav = (
                <>
                    <Link to="/">Home</Link>
                    <Link to={"/PanelAdministrador"}>Panel Admin</Link>
                    {/* <Link to="/Formulario">Contact</Link> */}

                    <button onClick={cerrarSesion}>Cerrar sesión</button>
                </>
            )
        } else {
            contenidoNav = (
                <>
                    <Link to="/">Home</Link>
                    <Link to={"/PerfilUsuario"}>Usuario</Link>
                    {/* <Link to="/Formulario">Contact</Link> */}

                    <button onClick={cerrarSesion}>Cerrar sesión</button>
                </>
            )
        }

    } else {
        contenidoNav = (
            <>
                <Link to="/">Home</Link>
                <Link to="/LoginUsuario">Login</Link>
                <Link to="/RegistroUsuario">Registro</Link>
            </>
        )
    }



    return (
        <div className="nav-container">
             <header className="nav-header">
                <div className="logo-container">
                    <h1 className="logo">HERO SUPERMERCADO</h1>
                </div>
                <nav className="nav-menu"> 

             <div className="nav-links"> 
            {contenidoNav}
             </div> 

             </nav>
            </header> 
        </div>
    )
}

export default Navi
