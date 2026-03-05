import React from 'react'
import { Link, useNavigate } from 'react-router-dom';


function PaginaInicio() {
    const navigate = useNavigate()
    async function loginCorrecto(){
        navigate("/RegistroUsuario")
    }
    return (
        <div>

        {/* ===== HERO SUPERMERCADO ===== */}
        <section id="hero-section" className="section hero">
            <div className="hero-content">
                <h2 className="hero-title">
                    Frescura y Ahorro en un Solo Lugar
                </h2>

                <p className="hero-text">
                    Bienvenido a nuestro supermercado digital. Encuentra productos
                    frescos, ofertas exclusivas y todo lo que necesitas para tu hogar.
                </p>

                <p className="hero-text">
                    Calidad garantizada, precios competitivos y una experiencia
                    moderna pensada para cada familia.
                </p>
            </div>
        </section>


        {/* ===== SOBRE NOSOTROS ===== */}
        <section id="about-section" className="section">
            <div className="section-container">
                <h2 className="section-title">Tu Supermercado de Confianza</h2>

                <p className="section-text">
                    Ofrecemos una amplia variedad de productos: frutas y verduras
                    frescas, carnes seleccionadas, productos de limpieza, abarrotes
                    y mucho más.
                </p>

                <p className="section-text">
                    Nuestro sistema permite explorar productos públicamente y
                    registrarte para acceder a promociones especiales y compras personalizadas.
                </p>
            </div>
        </section>


        {/* ===== CATEGORÍAS DESTACADAS ===== */}
        <section id="categories-section" className="section bg-light">
            <div className="section-container">
                <h2 className="section-title">Categorías Destacadas</h2>

                <div className="cards-container">

                    <div className="card category-card">
                        <h3 className="card-title">Frutas y Verduras</h3>
                        <p className="card-text">
                            Productos frescos seleccionados diariamente para garantizar
                            calidad y sabor en tu mesa.
                        </p>
                    </div>

                    <div className="card category-card">
                        <h3 className="card-title">Carnes y Lácteos</h3>
                        <p className="card-text">
                            Cortes premium y productos refrigerados con estándares
                            de conservación y frescura.
                        </p>
                    </div>

                    <div className="card category-card">
                        <h3 className="card-title">Abarrotes y Hogar</h3>
                        <p className="card-text">
                            Todo lo necesario para tu despensa y limpieza del hogar,
                            en un solo lugar.
                        </p>
                    </div>

                </div>
            </div>
        </section>


        {/* ===== BENEFICIOS Y ACCESO ===== */}
        <section id="benefits-section" className="section">
            <div className="section-container">
                <h2 className="section-title">Beneficios de Crear una Cuenta</h2>

                <p className="section-text">
                    Regístrate para acceder a promociones exclusivas,
                    historial de compras y ofertas personalizadas.
                </p>

                <ul className="access-list">
                    <li className="access-item">Exploración pública de productos</li>
                    <li className="access-item">Acceso a promociones especiales</li>
                    <li className="access-item">Historial y seguimiento de compras</li>
                    <li className="access-item">Gestión de perfil y datos personales</li>
                </ul>

                <button onClick={loginCorrecto} className="btn btn-secondary">
                    Crear Cuenta
                </button>
            </div>
        </section>

    </div>
    )
}

export default PaginaInicio
