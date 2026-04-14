import { Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import Sobre from './pages/Sobre/Sobre';
import Contato from './pages/Contato/Contato';
import Produtos from './pages/Produtos/Produtos';
import Equipe from './pages/Equipe/Equipe.jsx';
import img1 from './assets/img/logo.png';

import Cards from './components/Cards/Cards.jsx';
import img2 from './assets/img/img2.jpg';
import img3 from './assets/img/img3.jpg';
import img4 from './assets/img/img4.jpg';
import img5 from './assets/img/img5.jpg';

function App() {
  const Fundamentos = [
    { id: 1, titulo: 'Velas Detalhadas', conteudo: 'Velas detalhadas são perfeitas para quem busca um toque de elegância', capa: img2 },
    { id: 2, titulo: 'Velas Simples', conteudo: 'As velas simples são perfeitas para ambientes tranquilos', capa: img3 },
    { id: 3, titulo: 'Velas Religiosas', conteudo: 'Velas religiosas são perfeitas para a sua hora de devoção a sua religião', capa: img4 },
    { id: 4, titulo: 'Velas Casamento', conteudo: 'Velas de casamento, ideais para convidar os padrinhos no seu dia especial', capa: img5 }
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <h1>Sagrado Aroma</h1>
        <img src={img1} alt="Logo" className="img" />
        <nav className="menu">
          <Link to="/">Home</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/contato">Contato</Link>
          <Link to="/produtos">Produtos</Link>
          <Link to="/Equipe">Equipe</Link>
        </nav>
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/Equipe" element={<Equipe />} />
        </Routes>

      </main>

      <footer>
        <div className="footerdiv1">
          <p id="pfooter">
            Obrigada pela visita, espero que nossos aromas o tenham agradado! <br />
            © 2026 Sagrado Aroma.
          </p>
        </div>
      </footer>
    </div>
  );
}


export default App