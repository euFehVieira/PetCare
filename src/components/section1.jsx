import Styles from "./css/section1.module.css";
import coracao from "../assets/images/coracao-mao.svg"
import veterinario from "../assets/images/veterinario.png"
import escudo from "../assets/images/escudo.svg"

function Section1() {
  return (
    <section className={Styles.container}>

      <div className={Styles.div_esquerda} data-reveal="left">
        <div className={Styles.textos}>
          <h3>Cuidado que acolhe</h3>
          <h1>Saúde e bem-estar para cada fase do seu pet.</h1>
          <p>
            Na PetCare, cada atendimento é pensado para que você e seu melhor
            amigo se sintam tranquilos, cuidados e bem recebidos
          </p>
        </div>

        <div className={Styles.links}>
            <a className={Styles.link1} href="#contato">Agendar consulta</a>
            <a className={Styles.link2} href="#servicos">Conheça os serviços</a>
        </div>

        <div className={Styles.frase}>
            <img src={coracao} alt="icone-mao" />
            <p>uma experiência leve para tutores e pets</p>
        </div>
      </div>

      <div className={Styles.div_direita} data-reveal="right">
        <img src={veterinario} alt="veterinario" />

        <div className={Styles.card} data-reveal="scale">
            <img src={escudo} alt="escudo-img" />
            <div className={Styles.texto_card}>
                <h4>Cuidado de perto</h4>
                <p>Com carinho em cada etapa</p>
            </div>
        </div>
      </div>

    </section>
  );
}

export default Section1;
