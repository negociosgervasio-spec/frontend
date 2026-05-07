import '../styles/header.css'

import { motion, useScroll, useTransform } from "framer-motion";

function Header() {
    const { scrollY } = useScroll();

    // Faz a opacidade diminuir conforme o scroll
    const opacity = useTransform(scrollY, [0, 600], [1, 0]);
    // Faz o header subir suavemente
    const y = useTransform(scrollY, [0, 200], [0, -100]);
    return (
        <motion.header style={opacity, y}>
            <header id="main-header" className="flex-col gap-lg align-center justify-center pad-md">
                <div className="brand-wrapper">
                    <h2 className="brand">Love Forever</h2>
                </div>
                <nav>
                    <ul className="flex-row gap-lg">
                        <li><a href="#hero">Ínicio</a></li>
                        <li><a href="#intro">Sobre</a></li>
                        <li><a href="#details">Detalhes</a></li>
                        <li><a href="#testimonials">Testemunho</a></li>
                        <li><a href="#main-footer">Contato</a></li>
                    </ul>
                </nav>
            </header>
        </motion.header>

    );
}

export default Header;
