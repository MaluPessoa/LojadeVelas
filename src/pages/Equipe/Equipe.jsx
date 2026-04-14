import styles from './Equipe.module.css';
import img18 from '../../assets/img/img18.png';

function Equipe() {
  return (
    <section className={`page ${styles.equipePage}`}>
  <h2 className={styles.title}>Equipe</h2>
  <p>A equipe MAKAL é formada por pessoas dedicadas, unidas pelo compromisso, pela colaboração e pela vontade de crescer juntas. Composta por Maria Luiza Pessoa, Maria Luisa Dias, Ana Beatriz, Ana Luiza, Maria Alice e Leandro, o grupo se destaca pela harmonia, responsabilidade e espírito de equipe.<br />

  <br />

    Cada integrante contribui com suas próprias habilidades e ideias, tornando a MAKAL uma equipe completa e equilibrada. A troca de conhecimentos e o respeito entre todos fortalecem o trabalho coletivo, permitindo que enfrentem desafios com confiança e criatividade.<br />

    <br />

    Mais do que apenas um grupo, a MAKAL representa parceria, amizade e determinação. Juntos, buscam sempre evoluir, aprender e alcançar os melhores resultados, mostrando que o verdadeiro diferencial está na união e no empenho de cada um.

  </p>
  

  <div className={styles.imgContainer}>
    <img src={img18} alt="Imagem 18" className={styles.img18} />
  </div>
</section>
  )
}

export default Equipe