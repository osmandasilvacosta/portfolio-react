import Header from "./components/Header";
import Projetos from "./components/Projetos";
import Contato from "./components/Contato";
import "./style.css";

function App() {
  return (
    <>
      <Header />

      <section id="sobre">
        <h2>Sobre mim</h2>
        <p>
          Sou estudante da área de tecnologia com foco em desenvolvimento web.
        </p>
      </section>

      <Projetos />
      <Contato />

      <footer>
        <p>© 2026 - Osman da Silva Costa</p>
      </footer>
    </>
  );
}

export default App;
