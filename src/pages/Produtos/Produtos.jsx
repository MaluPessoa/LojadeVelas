import styles from './Produtos.module.css';
import Cards from '../../components/Cards/Cards';


import img2 from '../../assets/img/img2.jpg';
import img3 from '../../assets/img/img3.jpg';
import img4 from '../../assets/img/img4.jpg';
import img5 from '../../assets/img/img5.jpg';
import img9 from '../../assets/img/img9.jpg';
import img10 from '../../assets/img/img10.jpg';
import img11 from '../../assets/img/img11.jpg';
import img12 from '../../assets/img/img12.jpg';
import img13 from '../../assets/img/img13.jpg';
import img14 from '../../assets/img/img14.png';
import img15 from '../../assets/img/img15.jpg';
import img16 from '../../assets/img/img17.jpg';

function Produtos() {
  const Fundamentos = [
    { id: 5, titulo: 'Vela chantily com doces', conteudo: 'Um charme doce e criativo para deixar seu ambiente mais alegre e aconchegante', capa: img9 },
    { id: 6, titulo: 'Vela corações', conteudo: 'Perfeita para momentos românticos, trazendo amor e delicadeza ao ambiente.', capa: img10 },
    { id: 7, titulo: 'Vela floral base', conteudo: 'Inspirada na natureza, ideal para trazer leveza, frescor e tranquilidade ao seu espaço.', capa: img11 },
    { id: 8, titulo: 'Vela stranger things', conteudo: 'Velas temáticas para fãs, trazendo personalidade e estilo ao seu ambiente.', capa: img12 },
    { id: 9, titulo: 'Vela conjunto pedras', conteudo: 'Design sofisticado para quem busca elegância e exclusividade na decoração.', capa: img13 },
    { id: 10, titulo: 'Vela longa com detalhes', conteudo: 'Clássica e elegante, perfeita para criar uma atmosfera tranquila e refinada.', capa: img14 },
    { id: 11, titulo: 'Vela Casorio', conteudo: 'Perfeita para ocasiões especiais, trazendo delicadeza e significado para momentos únicos. Como lembrancinha.', capa: img15 },
    { id: 12, titulo: 'Vela com arranjo de flores', conteudo: 'Ideal para presentear ou decorar com um toque romântico e natural.', capa: img4 },
    { id: 1, titulo: 'Vela Floral pequena', conteudo: 'A vela floral pequena é essencial para eventos floridos e são perfeitas para trazer elegancia', capa: img2 },
    { id: 2, titulo: 'Vela Simples azul', conteudo: 'As velas simples azul é incrivel para ambientes tranquilos e perfeitos para trazer a paz ao ', capa: img3 },
    { id: 3, titulo: 'Vela Basica', conteudo: 'A vela básica é perfeita para ambientes simples e que precisam daquele cheirinho gostoso basico', capa: img16 },
    { id: 4, titulo: 'Vela Casado', conteudo: 'Velas de casamento, ideais para convidar os padrinhos no seu dia especial e ajudar a ter uma atmosfera acolhedora.', capa: img5 }
  ];

  return (
    <section className={`page ${styles.produtosPage}`}>
      <h2 className={styles.title}>Produtos</h2>
      <p>
        Aqui apresentamos nossos produtos de exelente qualidade, feitos com muito carinho e dedicação para transformar seus momentos em experiências especiais. Cada vela é criada com atenção aos detalhes, buscando oferecer fragrâncias envolventes e designs encantadores que se encaixam perfeitamente em qualquer ambiente. Explore nossa variedade de velas e descubra a magia que cada uma pode trazer para o seu dia a dia.
      </p>

      <section className="Fundamentos-grid">
        {Fundamentos.map(item => (
          <Cards key={item.id} {...item} />
        ))}
      </section>
    </section>
  );
}

export default Produtos;
