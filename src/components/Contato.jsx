export default function Contato() {
  return (
    <section id="contato">
      <h2>Contato</h2>
      <form>
        <input type="text" placeholder="Nome" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Mensagem"></textarea>
        <button>Enviar</button>
      </form>
    </section>
  );
}
