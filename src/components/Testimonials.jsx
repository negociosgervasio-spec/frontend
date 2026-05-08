import { FaStar } from "react-icons/fa";

import avatarImage1 from '../assets/avatar1.png'

import '../styles/testimonials.css'

const Testimonials = () => {
    return (
        <section id="testimonials">
            <div className="flex-col gap-lg align-center meta text-start">
                <h2 className="heading">O Que Nossos Clientes Dizem</h2>
                <p className="subheading">Histórias de amor e satisfação</p>
            </div>

            <div className="grid-col align-center justify-center gap-lg testimonials-grid pad-md mtop-xxl">
                <article className="card flex-col gap-lg pad-lg">
                    <div className="flex-row gap-md">
                        <div className="image-wrapper">
                            <img src="https://down-br.img.susercontent.com/file/0cf7ee601641f2a000c6bb3d64941478_tn" alt="Imagem do cliente" className="avatar" />
                        </div>
                        <div className="meta flex-col gap-xxs">
                            <h3 className="username title">brunalongo66</h3>
                            <div className="flex row gap-xxl">
                                <div>
                                    {Array.from({ length: 5 }).map((_, index) => (
                                        <FaStar key={index} className="star" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <p className="description">"É lindo🥺🫶🏽, pelo valor compensa muito, além de ser muito fofo, e também vem uma sacola da loja junto pra quem for presentear, eu amei!"</p>

                </article>
                <article className="card flex-col gap-lg pad-md ">
                    <div className="flex-row gap-md">
                        <div className="image-wrapper">
                            <img src="https://down-br.img.susercontent.com/file/br-11134233-7r98o-m3wq545sm2b9cd_tn" alt="Imagem do cliente" className="avatar" />
                        </div>
                        <div className="meta flex-col gap-xxs">
                            <h3 className="username title">yasmin1718</h3>
                            <div className="flex row gap-xxl">
                                <div>
                                    {Array.from({ length: 5 }).map((_, index) => (
                                        <FaStar key={index} className="star" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <p className="description">"O colar é lindo, a caixinha super delicada eu goste mt, comprei pra dar de presente pra minha sogra, e acredito q ela vai amar"</p>

                </article>

                <article className="card flex-col gap-lg pad-lg">
                    <div className="flex-row gap-md">
                        <div className="image-wrapper">
                            <img src="https://down-br.img.susercontent.com/file/br-11134233-81z1k-mepn9xrb239c79_tn" alt="Imagem do cliente" className="avatar" />
                        </div>
                        <div className="meta flex-col gap-xxs">
                            <h3 className="username title">alexknabben285</h3>
                            <div className="flex row gap-xxl">
                                <div>
                                    {Array.from({ length: 5 }).map((_, index) => (
                                        <FaStar key={index} className="star" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <p className="description">"Dei de presente pra minha namorada ela amou ficou feliz, chegou antes do prazo e em uma embalagem especial, vou comprar sempre agora."</p>

                </article>
            </div>
        </section>
    )
}

export default Testimonials