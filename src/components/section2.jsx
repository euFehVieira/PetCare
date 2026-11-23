import Styles from "./css/section2.module.css"
import Veterinarios from "../assets/images/veterinario-card.png"
import Vetor1 from "../assets/images/vetor1-card.svg"
import Vetor2 from "../assets/images/vetor2-card.svg"
import Vetor3 from "../assets/images/vetor3-card.svg"
import Vetor4 from "../assets/images/vetor4-card.svg"

function Section2(){
    return(
        <section className={Styles.section2} id="servicos" data-reveal>
            <div className={Styles.sec2_textos} data-reveal="left">
                <h3>Nossos cuidados</h3>
                <h2>Tudo o que seu pet precisa, com atenção de verdade.</h2>
                <p>Serviços apresentados para demonstrar uma jornada de cuidado completa, gentil e organizada.</p>
            </div>

            <div className={Styles.container_cards}>
                <div className={Styles.card} data-reveal="scale" data-reveal-delay="4" data-reveal-delay="3" data-reveal-delay="2" data-reveal-delay="1">
                    <img className={Styles.img_veterinarios} src={Veterinarios} alt="veterinario-img" />
                    <img src={Vetor1} alt="vetor1-img" />
                    <h3>Consultas</h3>
                    <p>Acompanhamento atento para a rotina e as necessidades do seu pet.</p>
                </div>
                <div className={Styles.card} data-reveal="scale">
                    <img className={Styles.img_veterinarios} src={Veterinarios} alt="veterinario-img" />
                    <img src={Vetor2} alt="vetor1-img" />
                    <h3>Vacinação</h3>
                    <p>Orientação cuidados para manter a proteção sempre em dia.</p>
                </div>
                <div className={Styles.card} data-reveal="scale">
                    <img className={Styles.img_veterinarios} src={Veterinarios} alt="veterinario-img" />
                    <img src={Vetor3} alt="vetor1-img" />
                    <h3>Exames</h3>
                    <p>Avaliações que ajudam a entender cada detalhe da saúde animal.</p>
                </div>
                <div className={Styles.card} data-reveal="scale">
                    <img className={Styles.img_veterinarios} src={Veterinarios} alt="veterinario-img" />
                    <img src={Vetor4} alt="vetor1-img" />
                    <h3>Banho e tosa</h3>
                    <p>Bem estar e higiene em uma rotina preparada com delicadeza.</p>
                </div>
            </div>
        </section>
    )
}

export default Section2