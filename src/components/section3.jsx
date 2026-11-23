import Styles from "./css/section3.module.css";
import Coracao from "../assets/images/vetor1-sec3.svg";
import Verificado from "../assets/images/vetor2-sec3.svg"
import Escudo from "../assets/images/vetor3-sec3.svg"

function Section3() {
  return (
    <section className={Styles.section3} id="equipe">
      <div className={Styles.container} data-reveal="scale">
          <div className={Styles.textos_sec3} data-reveal="left">
        <h3>Por que a petcare</h3>
        <h2>Cuidado que transmite confiança.</h2>
        <p>
          Nossa proposta é combinar escuta, conhecimento e um espaço tranquilo
          para tornar cada visita mais confortável
        </p>
      </div>

      <div className={Styles.sec3_cards}>

        <div className={Styles.card} data-reveal data-reveal-delay="3" data-reveal-delay="2" data-reveal-delay="1">
          <img src={Coracao} alt="coração-img" />
          <div className={Styles.text_card}>
            <h2>Atendimento personalizado</h2>
            <p>Cada pet é recebido com atenção ás suas particularidades.</p>
          </div>
        </div>

        <div className={Styles.card} data-reveal>
          <img src={Verificado} alt="verificado-img" />
          <div className={Styles.text_card}>
            <h2>Profissionais Qualificados</h2>
            <p>Uma equipe preparada para orientar você com clareza e carinho.</p>
          </div>
        </div>

        <div className={Styles.card} data-reveal>
          <img src={Escudo} alt="escudo-img" />
          <div className={Styles.text_card}>
            <h2>Ambiente Seguro</h2>
            <p>Um espaço leve, organizado e pensado para o conforto animal.</p>
          </div>
        </div>

      </div>
      </div>
    </section>
  );
}

export default Section3;
