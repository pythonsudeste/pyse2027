import styles from "./Footer.module.css";
import Link from 'next/link';
import logoImg from '../assets/snake_de_bone.png';
import { NewImage } from "@/feature/NewImage";
import ig from './assets/ig.svg';
import linkedin from './assets/linkedin.svg'
import { StaticImageData } from 'next/image';

type LinksProps = {
    img? : StaticImageData,
    texto : string,
    href : string
}

const Links : LinksProps[] = [
    {
        img : ig,
        texto : "@pythonsudeste",
        href : "https://www.instagram.com/pythonsudeste/"
    },
    {
        img : linkedin,
        texto : "/python-sudeste",
        href : "https://www.linkedin.com/company/python-sudeste/"
    },
    {
        img : linkedin,
        texto : "sudeste@python.org.br",
        href : "mailto:sudeste@python.org.br"
    },
    {
        texto : "Ingressos",
        href : "/"
    },
    {
        texto : "Sobre",
        href : "/"
    },
    {
        texto : "Local",
        href : "/"
    },
    {
        texto : "Cronograma",
        href : "/"
    },
    {
        texto : "Chamada de trabalhos",
        href : "/"
    },
    {
        texto : "Plano de Patrocínio",
        href : "/"
    },
    {
        texto : "Código de conduta",
        href : "/"
    },
]

export const Footer = () => {
    return (
        <footer className={styles.container}>
            <div className={styles.itens}>
                <div className={styles.colunaEsquerda}>
                    <Link
                        href={'/'}
                        className={styles.colunaEsquerdaInicioImg}
                    >
                        <NewImage
                            src={logoImg}
                            alt='Logo da PYSE'
                            width={"62px"}
                            height={"62px"}
                        />
                    </Link>
                    {Links.slice(0, 3).map((link) => (
                        <Link
                            href={link.href}
                            key={link.texto} 
                        >
                            {link.img &&
                                <img src={link.img.src} alt={link.texto} />
                            }
                            {link.texto}
                        </Link>
                    ))}
                </div>
                <div className={styles.colunaDireita}>
                    {Links.slice(3).map((link) => (
                        <Link
                            href={link.href}
                            key={link.texto} 
                        >
                            {link.texto}
                        </Link>
                    ))}
                </div>
            </div>
            <div className={styles.anuncio}>
                <p>A Python Sudeste é uma conferência sem fins lucrativos realizada por voluntários visando promover a linguagem de programação de código aberto Python.</p>
            </div>
        </footer>
    )
}