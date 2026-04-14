import styles from './Sobre.module.css';
import img6 from '../../assets/img/img6.jpg';
import img7 from '../../assets/img/img7.jpg';
import img8 from '../../assets/img/img8.jpg';

function Sobre() {
  return (
    <section className={`page ${styles.sobrePage}`}>
      <h2 className={styles.title}>Sobre</h2>
      <p>
        Somos uma loja apaixonada por transformar ambientes e criar experiências únicas por meio de aromas e luz. Cada uma de nossas velas é produzida com cuidado, dedicação e atenção aos detalhes, sempre buscando qualidade, delicadeza e beleza em cada criação.<br />
        <br />

        Nosso propósito é proporcionar conforto, tranquilidade e bem estar, tornando cada momento mais especial e cada ambiente mais acolhedor. Acreditamos que pequenas experiências fazem toda a diferença, e é por isso que valorizamos o carinho em cada etapa do nosso trabalho.<br />
        
        <br />
        Queremos ser reconhecidos por inspirar sensações boas e levar aconchego para cada vez mais pessoas e lares, criando produtos que façam parte da rotina e dos momentos importantes de quem escolhe a nossa marca.<br />

        <br />
        Trabalhamos guiados pelo cuidado, pela dedicação, pela qualidade e pela valorização dos pequenos momentos, porque acreditamos que são eles que tornam a vida mais leve, bonita e cheia de significado.


        


      </p>
        <div className={styles.imgsobre}>
      <img src={img6} alt="Imagem 6" className={styles.img6} />
      <img src={img7} alt="Imagem 7" className={styles.img6} />
      <img src={img8} alt="Imagem 8" className={styles.img6} />
        </div>


   </section>
  )
}

export default Sobre