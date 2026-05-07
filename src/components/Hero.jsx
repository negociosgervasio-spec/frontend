
import heroImage from '../assets/hero.png'

import { WiStars } from "react-icons/wi";

import '../styles/hero.css'

const Hero = ({ link = "#" }) => {
    return (
        <section id='hero'>
            <div className="grid-col gap-lg align-center">
                <div className="content flex-col gap-xxl">
                    <div className="tagline-wrapper flex-row gap-md align-center justify-center">
                        <WiStars size={24} />
                        <p className='tagline'>Especial Dia das Mães</p>
                        <WiStars size={24} />
                    </div>
                    <div className="meta flex-col gap-xxl">
                        <h1>Amor Eterno <br /> <span>em cada Detalhe</span></h1>
                        <p>Descubra nossa coleção exclusiva de joias elegantes, criadas para celebrar momentos especiais e eternizar histórias de amor.</p>
                    </div>
                    <div className="actions flex-row gap-lg">
                        <a className='btn-primary btn-lg' href={link}>Comprar Agora</a>
                        <a className='btn-outline btn-lg' href='#details'>Saiba Mais</a>
                    </div>
                </div>
                <div className="image-wrapper">
                    <img src={heroImage} alt="Imagem de uma mãe recebendo um presente" />
                </div>
            </div>
        </section>
    )
}

export default Hero