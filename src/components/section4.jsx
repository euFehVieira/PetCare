import Styles from "./css/section4.module.css";
import Aspas from "../assets/images/aspas.svg"

function Section4() {
  return (
    <section className={Styles.section4} id="depoimentos">
      <div className={Styles.textos_sec4} data-reveal="left">
        <div className={Styles.text_left}>
          <h3>POR QUE A PETCARE</h3>
          <h2>Cuidado que transmite confiança.</h2>
        </div>
        <div className={Styles.text_right}>
          <p>
            Depoimentos fictícios incluídos apenas para demonstração deste
            protótipo
          </p>
        </div>
      </div>

      <div className={Styles.cards_sec5}>
          <div className={Styles.card} data-reveal="scale" data-reveal-delay="2" data-reveal-delay="1">
            <img src={Aspas} alt="aspas-img" />

            <p>“O atendimento foi muito acolhedor. Meu cachorro ficou tranquilo e eu recebi todas as orientações com muita clareza”</p>

            <span>Exemplo fictício - Marina e Theo</span>
          </div>
          <div className={Styles.card} data-reveal="scale">
            <img src={Aspas} alt="aspas-img" />

            <p>“O atendimento foi muito acolhedor. Meu cachorro ficou tranquilo e eu recebi todas as orientações com muita clareza”</p>

            <span>Exemplo fictício - Marina e Theo</span>
          </div>
      </div>
    </section>
  );
}

export default Section4;
