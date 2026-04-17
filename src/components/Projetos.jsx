export default function Projetos() {
  const projetos = [
    {
      nome: "Loja Virtual",
      descricao: "Plataforma de comércio eletrônico",
      link: "#"
    },
    {
      nome: "Site Pessoal",
      descricao: "Apresentação pessoal",
      link: "#"
    },
    {
      nome: "App de Tarefas",
      descricao: "Gerenciamento de tarefas",
      link: "#"
    }
  ];

  return (
    <section id="projetos">
      <h2>Meus Projetos</h2>

      <div className="grid">
        {projetos.map((projeto, index) => (
          <div className="card" key={index}>
            <h3>{projeto.nome}</h3>
            <p>{projeto.descricao}</p>
            <a href={projeto.link}>Ver projeto</a>
          </div>
        ))}
      </div>
    </section>
  );
}
