

import { LuFacebook, LuInstagram, LuTwitter } from "react-icons/lu";

import { MdLocationOn, MdOutlineEmail, MdOutlineLocalPhone, MdOutlineLocationOn } from "react-icons/md";

import '../styles/footer.css'

const Footer = () => {
    return (
        <footer id="main-footer">
            <div className="container">
                <div className="main-content flex-col justify-between gap-lg pad-md">
                    <div className="social flex-col gap-lg">
                        <div className="meta flex-col gap-md">
                            <h3>Love Forever</h3>
                            <p>Criando momentos eternos <br /> através de joias exclusivas <br /> e elegantes.</p>
                        </div>
                        <nav className="navbar">
                            <ul className="flex-row gap-lg align-center">
                                <li ><a href="#" id='facebook'><LuFacebook size={24} /></a></li>
                                <li ><a href="#" id='instagram'><LuInstagram size={24} /></a></li>
                                <li ><a href="#" id='twitter'><LuTwitter size={24} /></a></li>
                            </ul>
                        </nav>
                    </div>

                    <div className="flex-col gap-lg">
                        <h3>Links Rápidos</h3>
                        <nav className="navbar">
                            <ul className="flex-col gap-lg">
                                <li><a href="#">Ínicio</a></li>
                                <li><a href="#">Produtos</a></li>
                                <li><a href="#">Sobre nós</a></li>
                                <li><a href="#">Blog</a></li>
                                <li><a href="#">Contato</a></li>
                            </ul>
                        </nav>
                    </div>

                    <div className="flex-col gap-lg" id="contact">
                        <h3>Contato</h3>
                        <address className="flex-col gap-sm">
                            <div className="flex-row gap-md"><MdOutlineEmail size={24} /><p>contato@loveforever.com.br</p></div>
                            <div className="flex-row gap-md"><MdOutlineLocalPhone size={24} /><p>55+ (11) 96582-4246</p></div>
                            <div className="flex-row gap-md"><MdLocationOn size={24} /><p>Rua Bélgica, 2000 - Itapevi/SP</p></div>
                        </address>
                    </div>
                </div>
            </div>

            <div className="flex-col align-center justify-center pad-lg">
                <hr className="separator" />
                <p>&copy; 2026 Love Forever. Todos os direitos reservados.</p>
            </div>

        </footer>
    )
}

export default Footer