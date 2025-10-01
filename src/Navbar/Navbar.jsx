import React from 'react'
import './Navbar.css'
import CartWidget from '../CartWidget/CartWidget'
import Logo from '../img/logo.png'

function Navbar() {
    return (
        <div>
            <div className="n-wrapper">
                <div className="n-left">
                    <img src={Logo} alt="Logo" className="n-logo" />
                </div>
                <div className='n-center'>
                    <ul className='n-list'>
                        <li className='n-list-item'>Inicio</li>
                        <li className='n-list-item'>Celulares</li>
                        <li className='n-list-item'>Watchs</li>
                        <li className='n-list-item'>Tablets</li>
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