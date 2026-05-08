import aboutImage from '../assets/about.png'

import '../styles/about.css'

const About = ({ link = "#" }) => {
    return (
        <section id="about">
            <div className="grid-col align-center justify-center gap-xxl">
                <div className="flex-col gap-lg">
                    <div className="meta flex-col gap-lg text-center">
                        <span className='tagline'>Amor Eterno — O Presente Perfeito</span>
                        <h2 className='heading'>Surpreenda <br /> quem você ama <br /> com elegância e <br /> emoção.</h2>
                        <p className='subheading'>Um conjunto exclusivo com 6 rosas artificiais de alta qualidade e um colar dourado com pingente cravejado de cristais, embalado em uma caixa sofisticada pronta para encantar em qualquer ocasião especial.</p>
                    </div>
                    <div className="actions flex-row gap-lg">
                        <a href={link} className='btn btn-primary'>Comprar agora</a>
                        <a href="#details" className='btn btn-outline'>Saber Mais</a>
                    </div>
                </div>

                <div className="image-wrapper">
                    <img src={aboutImage} alt="Mulher usando o colar Love Forever" />
                </div>
            </div>
        </section>
    )
}

export default About