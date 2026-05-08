import packagingImage from '../assets/intro1.png'
import pendantImage from '../assets/intro2.png'
import rosesImage from '../assets/intro3.png'

import '../styles/intro.css'

const Intro = () => {
    return (
        <section id='intro'>
            <div className="container flex-col gap-md align-center">
                <div className="cards-grid grid-col gap-md">
                    <article className="card-intro flex-col gap-md">
                        <div className="image-wrapper">
                            <img src={packagingImage} alt="Embalagem Love Forever" />
                        </div>
                        <div className="meta flex-col align-center jutify-center gap-md text-center">
                            <h3 className='brand-title title'>Embalagem <br />Pronta para Presente</h3>
                            <p className='subtitle'>Surpreenda quem você ama.</p>
                        </div>
                    </article>

                    <article className="card-intro flex-col align-center jutify-center gap-md text-center">
                        <div className="image-wrapper">
                            <img src={pendantImage} alt="Pingente Love Forever" />
                        </div>
                        <div className="meta flex-col gap-md text-center">
                            <h3 className='brand-title title'>Pingente Brilhante <br />e Elegante</h3>
                            <p className='subtitle'>Surpreenda quem você ama.</p>
                        </div>
                    </article>

                    <article className="card-intro flex-col align-center jutify-center gap-md text-center ">
                        <div className="image-wrapper">
                            <img src={rosesImage} alt="Embalagem Love Forever" />
                        </div>
                        <div className="meta flex-col gap-md text-center">
                            <h3 className='brand-title title'>Rosas de Alta<br />Qualidade</h3>
                            <p className='subtitle'>Surpreenda quem você ama.</p>
                        </div>
                    </article>
                </div>
                <div className="meta flex-col gap-md align-center justify-center end-content mtop-xxl text-center">
                    <h2 className='heading brand-title'>Amor Eterno</h2>
                    <p className='subheading'>O Presente Perfeito para quem Você Ama!</p>
                </div>
            </div>
        </section>
    )
}

export default Intro