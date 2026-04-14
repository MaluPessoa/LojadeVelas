import styles from './Home.module.css';
import Cards from '../../components/Cards/Cards';
import img2 from '../../assets/img/img2.jpg';
import img3 from '../../assets/img/img3.jpg';
import img4 from '../../assets/img/img4.jpg';
import img5 from '../../assets/img/img5.jpg';

function Home() {
  const Fundamentos = [
    { id: 1, titulo: 'Velas Detalhadas', conteudo: 'Velas detalhadas são perfeitas para quem busca um toque de elegância', capa: img2 },
    { id: 2, titulo: 'Velas Simples', conteudo: 'As velas simples são perfeitas para ambientes tranquilos', capa: img3 },
    { id: 3, titulo: 'Velas Religiosas', conteudo: 'Velas religiosas são perfeitas para a sua hora de devoção a sua religião', capa: img4 },
    { id: 4, titulo: 'Velas Casamento', conteudo: 'Velas de casamento, ideais para convidar os padrinhos no seu dia especial', capa: img5 }
  ];

  return (
    <section className={`page ${styles.homePage}`}>
      <h2 className={styles.title}>Conheça os nossos pedaçinhos de Aromas</h2>
      <p>
        Aqui, cada vela é criada com carinho para transformar momentos simples em experiências especiais. Cada detalhe é pensado para levar mais aconchego e beleza ao seu dia.<br />
        Com luz suave e fragrâncias envolventes, queremos criar um ambiente acolhedor, cheio de paz e bem estar. Nossas velas tornam cada instante mais especial.<br />
        Sinta, relaxe e deixe seu ambiente florescer.
      </p>

      <section className="Fundamentos-grid">
        {Fundamentos.map(item => (
          <Cards key={item.id} {...item} />
        ))}
      </section>
    </section>
  );
}

export default Home;
