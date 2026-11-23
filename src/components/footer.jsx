import Styles from "./css/footer.module.css";
import Logo from "../assets/images/logo.svg";
import Insta from "../assets/images/insta-footer.svg";
import Face from "../assets/images/face-footer.svg";
import Menssage from "../assets/images/menssage-footer.svg";

function Footer() {
  return (
    <footer className={Styles.footer} id="contato" data-reveal>
      <div className={Styles.container_footer}>

        <div className={Styles.footer_card1} data-reveal="left">
          <div className={Styles.logo}>
            <img src={Logo} alt="logo" />
            <h2>PetCare Clínica Veterinária</h2>
          </div>

          <p>
            Um espaço fictício criado para inspirar uma rotina de cuidado mais
            leve e próxima.
          </p>

          <div className={Styles.links_ifm}>
            <img src={Insta} alt="" />
            <img src={Face} alt="" />
            <img src={Menssage} alt="" />
          </div>
        </div>

        <div className={Styles.footer_card2} data-reveal>
            <ul>
                <li><h2>Contato</h2></li>
                <li><p>Rua das Patinhas, 123 - Jardim Verde, São Paulo - SP</p></li>
                <li><p>(11) 4000-000</p></li>
                <li><p>oi@petcare.exemplo</p></li>
            </ul>
        </div>

        <div className={Styles.footer_card3} data-reveal="right">
            <ul>
                <li><h2>Horário de atendimento</h2></li>
                <li><p>Segunda a sexta: 8h às 18h</p></li>
                <li><p>Sábado: 8h às 13h</p></li>
            </ul>
        </div>

      </div>

      <div className={Styles.bottom_footer}>
        <p>
          Protótipo visual fictício. Não representa atendimento ou agendamento
          real.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
