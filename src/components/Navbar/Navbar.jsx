import React from 'react'
import './Navbar.css'
import CartWidget from '../CartWidget/CartWidget'
import Logo from '/Users/Andres De Abreu/OneDrive/Escritorio/seoul-tech/public/img/logo.png'
import { Link } from 'react-router-dom'


function Navbar() {
    return (
        <div>
            <div className="n-wrapper">
                <div className="n-left">
                    <Link to="/">
                        <img src={Logo} alt="Logo" className="n-logo" />
                    </Link>
                </div>
                <div className='n-center'>
                    <ul className='n-list'>
                        <li className='n-list-item'>
                            <Link to="/">Inicio</Link>
                        </li>
                        <li className='n-list-item'>
                            <Link to="/category/smartphones">Smartphones</Link>
                        </li>
                        <li className='n-list-item'>
                            <Link to="/category/accesorios">Accesorios</Link>
                        </li>
                        <li className='n-list-item'>
                            <Link to="/category/tablets">Tablets</Link>
                        </li>
                    </ul>
                </div>
                <div className='n-right'>
                    <CartWidget />
                </div>
            </div>
        </div>
    )
}

export default Navbar