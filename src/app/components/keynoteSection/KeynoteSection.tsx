import styles from "./KeynoteSection.module.css";

export const KeynoteSection = () => {
    return (
        <section className={styles.container}>
            <div className={styles.itens}>
                <div className={styles.header}>
                    <h3>Keynotes</h3>
                </div>
                <div className={styles.cards}>
                    <Card
                        name="Gato palestrante"
                        bio="Gato que palestra palestras palestradas enquanto palestra sobre palestras ainda nao palestradas para palestra na hora de fazer uma palestra sobre palestras palestradas e não palestradas"
                        src="https://img.magnific.com/fotos-gratis/gato-alegre-a-divertir-se_23-2151082399.jpg?semt=ais_hybrid&w=740&q=80"
                    />
                    <Card
                        name="Gato palestrante"
                        bio="Gato que palestra palestras palestradas enquanto palestra sobre palestras ainda nao palestradas para palestra na hora de fazer uma palestra sobre palestras palestradas e não palestradas"
                        src="https://img.magnific.com/fotos-gratis/gato-alegre-a-divertir-se_23-2151082399.jpg?semt=ais_hybrid&w=740&q=80"
                    />
                </div>
            </div>
        </section>
    )
}

type CardProps = {
    src : string,
    name : string,
    bio : string
}

const Card = (
    { src , name , bio } : CardProps
) => {
    return (
        <div className={styles.keynoteCard}>
            <img src={src} alt={name} />
            <h4>{name}</h4>
            <p>{bio}</p>
        </div>
    )
}