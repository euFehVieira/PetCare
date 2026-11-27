import { useState } from 'react'
import Styles from './css/header.module.css'
import Logo from '../assets/images/logo.svg'

function Header() {
    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    return (
        <header className={Styles.header} id="inicio">
            <a className={Styles.logo} href="#inicio" aria-label="PetCare - início" onClick={closeMenu}>
                <img src={Logo} alt="" />
                <h2>PetCare Clínica Veterinária</h2>
            </a>

            <button
                className={`${Styles.menuToggle} ${menuOpen ? Styles.menuOpen : ''}`}
                type="button"
                aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={menuOpen}
                aria-controls="navegacao-principal"
                onClick={() => setMenuOpen((open) => !open)}
            >
                <span></span><span></span><span></span>
            </button>

            <nav id="navegacao-principal" className={`${Styles.navbar} ${menuOpen ? Styles.navbarOpen : ''}`}>
                <a href="#inicio" onClick={closeMenu}>Início</a>
                <a href="#servicos" onClick={closeMenu}>Serviços</a>
                <a href="#equipe" onClick={closeMenu}>Equipe</a>
                <a href="#contato" onClick={closeMenu}>Contato</a>
                <a className={Styles.mobileCta} href="#contato" onClick={closeMenu}>Agendar consulta</a>
            </nav>

            <a className={Styles.button} href="#contato">Agendar consulta</a>
        </header>
    )
}

export default Header
