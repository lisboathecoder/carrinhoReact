import styles from "./Carrinho.module.css";
    
function Carrinho({ itens }) {
    const calcularTotal = () => {
        return itens.reduce((total, item) => total + item.preco * item.quantidade, 0);
    };
    return (
        <div className={styles.containerCarrinho}>
            <div className={styles.listaProdutos}>
                {itens.map((item) => (
                    <div key={item.id} className={styles.cardItem}>
                        <img src={item.imagem} alt={item.nome} className={styles.fotoProduto} />
                        <div className={styles.infoProduto}>
                            <h3>{item.nome}</h3>
                            <p>R$ {item.preco.toFixed(2)}</p>
                        </div>
                        <div className={styles.precoBox}>
                            R$ {(item.preco * item.quantidade).toFixed(2)}
                        </div>
                    </div>
                ))}
            </div>
            <div className={styles.linhaDivisoria} />
            <div className={styles.totalBox}>
                <span>Total:</span>
                <span className={styles.valorDestaque}>R$ {calcularTotal().toFixed(2)}</span>
            </div>
            <div className={styles.botaoFinalizar}>
                <button className={styles.botaoText}>Finalizar Compra</button>
            </div>
        </div>
    );
}

export default Carrinho;