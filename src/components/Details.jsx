import pendantImage from '../assets/details1.png'
import rosesImage from '../assets/details2.png'
import boxImage from '../assets/details3.png'
import durabilityImage from '../assets/details4.png'
import excluvityImage from '../assets/details5.png'

import '../styles/details.css'

const Details = () => {
    return (
        <section id="details">

            <div className="flex-col text-center gap-md">
                <h2 className='heading'>Amor Eterno — Detalhes do Produto</h2>
                <p className='subheading'>Este conjunto exclusivo foi desenvolvido para transmitir sofisticação e emoção em cada detalhe.</p>
            </div>
            <div className="details-grid mtop-xxl flex-col gap-lg gap-md">
                <article className="card-details flex-col gap-lg align-center justify-center pad-sm" id='pendant-card'>
                    <div className="image-wrapper">
                        <img src={pendantImage} alt="Imagem do Colar" className="img-details" />
                    </div>
                    <div className="flex-col gap-md meta">
                        <h3 className='title'>Colar</h3>
                        <p className='description'>Confeccionado em liga metálica dourada de alta qualidade, com pingente em formato de coração cravejado de cristais brilhantes, garantindo durabilidade e um acabamento reluzente que não perde o brilho com o tempo.</p>
                    </div>
                </article>

                <article className="card-details flex-col gap-lg align-center justify-center pad-sm" id='roses-card'>
                    <div className="image-wrapper">
                        <img src={rosesImage} alt="Imagem do Colar" className="img-details" />
                    </div>
                    <div className="flex-col gap-md meta">
                        <h3 className='title'>Rosas Artificiais</h3>
                        <p className='description'>Seis unidades em tom vermelho intenso, produzidas com tecido aveludado e acabamento realista que imita pétalas naturais. Diferente das flores frescas, estas mantêm sua beleza por anos, simbolizando sentimentos duradouros.</p>
                    </div>
                </article>

                <article className="card-details flex-col gap-lg align-center justify-center pad-sm" id='box-card'>
                    <div className="image-wrapper">
                        <img src={boxImage} alt="Imagem do Colar" className="img-details" />
                    </div>
                    <div className="flex-col gap-md meta">
                        <h3 className='title'>Embalagem</h3>
                        <p className='description'>Caixa preta com acabamento premium em veludo interno, acompanhada de laço dourado em cetim. A embalagem já vem pronta para presente, eliminando a necessidade de embrulho adicional.</p>
                    </div>
                </article>

                <article className="card-details flex-col gap-lg align-center justify-center pad-sm" id='durability-card'>
                    <div className="image-wrapper">
                        <img src={durabilityImage} alt="Imagem do Colar" className="img-details" />
                    </div>
                    <div className="flex-col gap-md meta">
                        <h3 className='title'>Durabilidade</h3>
                        <p className='description'>Tanto o pingente quanto as rosas foram projetados para resistir ao desgaste do tempo, tornando o conjunto uma lembrança eterna.</p>
                    </div>
                </article>

                <article className="card-details flex-col gap-lg align-center justify-center pad-sm" id='exclusivity-card'>
                    <div className="image-wrapper">
                        <img src={excluvityImage} alt="Imagem do Colar" className="img-details" />
                    </div>
                    <div className="flex-col gap-md meta">
                        <h3 className='title'>Exclusividade</h3>
                        <p className='description'>Cada detalhe foi pensado para criar uma experiência única, ideal para aniversários, datas românticas, casamentos ou qualquer ocasião especial.</p>
                    </div>
                </article>
            </div>
        </section>
    )
}

export default Details