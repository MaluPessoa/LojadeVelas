import styles from './Cards.module.css';

const Cards = ({ titulo, conteudo, capa }) => {
  return (
    <div className={styles['card-jogo']}>
      <div className={styles['card-info']}>
        <h3 className={styles['card-titulo']}>{titulo}</h3>
        <p className={styles['card-conteudo']}>{conteudo}</p>
      </div>
      <div className={styles['card-imagem-container']}>
        <img 
          src={capa} 
          alt={`Capa do jogo ${titulo}`}
          className={styles['card-imagem']}
        />
      </div>
    </div>
  );
};

export default Cards;
