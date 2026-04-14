import styles from './Contato.module.css'
import { Link } from 'react-router-dom';

function Contato() {
  return (
    <section className={`page ${styles.contatoPage}`}>
<h2 className={styles.title}>Contato</h2>
      <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.header}>
                    <h1 className={styles.titulo}>Para entrar em contato conosco</h1>
                    
                </div>

                <form className={styles.formulario}>
                    <div className={styles.grupoInput}>
                        <label>Nome</label>
                        <input type="text" name="nome" required />
                    </div>

                    <div className={styles.grupoInput}>
                        <label>Sobrenome</label>
                        <input type="text" name="sobrenome" required />
                    </div>

                    <div className={styles.linhaDupla}>
                        <div className={styles.grupoInput}>
                            <label>E-mail</label>
                            <input type="text" name="email" required />
                        </div>

                        <div className={styles.grupoInput}>
                            <label>Cidade</label>
                            <select name="cidade" required>
                                <option value="">Selecione...</option>
                                <option value="1A">Valinhos</option>
                                <option value="1B">Vinhedo</option>
                                <option value="2A">Campinas</option>
                                <option value="3A">Jundiaí</option>
                            </select>
                        </div>
                    </div>

                    <div className={styles.grupoInput}>
                        <label>Telefone para contato</label>
                        <input type="tel" name="telefone" required />
                    </div>

                    <button type="submit" className={styles.botao}>Realizar Cadastro</button>
                </form>
            </div>
        </div>
      <p>
        Caso tenha algum questionamento, sugestão ou queira saber mais sobre nossos produtos, não hesite em entrar em contato conosco. Estamos aqui para ajudar e adoraríamos ouvir de você!
      </p>
      <p>Email: SagradoAroma@gmail.com<br />
        Telefone: (11) 16234-5678<br />
        Endereço: Rua dos Aromas, 123, São Paulo, SP<br />
        Redes Sociais: @SagradoAroma (Instagram, Facebook, Twitter)
      </p>
    
    </section>
  )
}


export default Contato