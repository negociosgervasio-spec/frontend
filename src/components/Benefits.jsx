import { LuShield, LuTruck, LuMedal } from "react-icons/lu";

import '../styles/benefits.css'

const Benefits = () => {
    return (
        <section id="benefits">
            <div className="flex-col justify-between">
                <div className="flex-col gap-lg text-center meta">
                    <h2 className="heading">Por Que Escolher a Love Forever</h2>
                    <p className="subheading">Excelência em cada detalhe</p>
                </div>
                <div className="grid-col justify-between gap-lg mtop-xxl benefits-grid">
                    <article className="card benefits pad-xxl flex-col align-center text-center">
                        <div className="image-wrapper">
                            <div className="icon-wrapper">
                                <LuShield size={40} />
                            </div>
                            <div className="meta flex-col gap-lg">
                                <h3 className="card-title title">Garantia Vitalícia</h3>
                                <p className="card-subtitle description">Todas as nossas peças contam com garantia vitalícia e certificado de autenticidade.</p>
                            </div>
                        </div>
                    </article>

                    <article className="card benefits pad-xxl flex-col align-center text-center">
                        <div className="image-wrapper">
                            <div className="icon-wrapper">
                                <LuTruck size={40} />
                            </div>
                            <div className="meta flex-col gap-lg">
                                <h3 className="card-title title">Entrega Segura</h3>
                                <p className="card-subtitle description">Envio rápido e seguro para todo o Brasil com rastreamento em tempo real.</p>
                            </div>
                        </div>
                    </article>

                    <article className="card benefits pad-xxl flex-col align-center text-center">
                        <div className="image-wrapper">
                            <div className="icon-wrapper">
                                <LuMedal size={40} />
                            </div>
                            <div className="meta flex-col gap-lg">
                                <h3 className="card-title title">Qualidade Premium</h3>
                                <p className="card-subtitle description">Materiais nobres selecionados e acabamento artesanal de alta qualidade.</p>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    )
}

export default Benefits