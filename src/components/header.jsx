import Styles from './css/header.module.css'
import Logo from '../assets/images/logo.svg'

function Header(){
    return(
        <header className={Styles.header} id="inicio">
            <div className={Styles.logo}>
                <img src={Logo} alt="img-logo" />
                <h2>PetCare Clínica Veterinária</h2>
            </div>

            <nav className={Styles.navbar}>
                <a href="#inicio">Início</a>
                <a href="#servicos">Serviços</a>
                <a href="#equipe">Equipe</a>
                <a href="#contato">Contato</a>
            </nav>

            <a className={Styles.button} href="#contato">Agendar consulta</a>
        </header>
    )
}

export default Header