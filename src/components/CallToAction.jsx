import ctaImage from '../assets/cta.png'

import '../styles/cta.css'

import React from 'react'

const CallToAction = ({ link = "#" }) => {
    return (
        <section id="call-to-action">
            <div className="grid-col gap-lg">
                <div className="flex-col gap-lg meta text-start">
                    <h2 className='title'>Garanta já o presente que transmite amor eterno.</h2>
                    <a href={link} className="btn-lg btn-primary" id='btn-cta'>Comprar Agora</a>
                </div>
                <div className="image-wrapper">
                    <img src={ctaImage} alt="Image do colar Love Forever" />
                </div>
            </div>
        </section>
    )
}

export default CallToAction