import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function DetalhesProduto() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((resposta) => {
        if (!resposta.ok) throw new Error('Produto não encontrado');
        return resposta.json();
      })
      .then((dados) => {
        if (!dados) throw new Error('Produto inexistente');
        setProduto(dados);
        setCarregando(false);
      })
      .catch(() => {
        setErro(true);
        setCarregando(false);
      });
  }, [id]);

  if (carregando) return <h2 style={{color: '#ff4d94', textAlign: 'center', marginTop: '50px'}}>Buscando detalhes... 🎀</h2>;
  
  if (erro || !produto) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px', color: '#fff' }}>
        <h2>Produto não encontrado! 🚫</h2>
        <Link to="/" style={{color: '#ff4d94'}}>Voltar para a loja</Link>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <div className="image-wrapper">
        <img 
          src={produto.image} 
          alt={produto.title} 
          style={{ width: '100%', height: 'auto', objectFit: 'contain' }} 
        />
      </div>

      <div className="info-wrapper">
        <span className="category-tag">{produto.category}</span>
        
        <h1 style={{ 
          textAlign: 'left', 
          margin: '0', 
          fontSize: '2.5rem', 
          lineHeight: '1.1',
          color: '#ffe4e6' 
        }}>
          {produto.title}
        </h1>

        <p className="price-detail">R$ {produto.price?.toFixed(2)}</p>

        <p style={{ color: '#ffb3d1', lineHeight: '1.6', fontSize: '1.1rem', opacity: 0.8 }}>
          {produto.description}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginTop: '10px' }}>
           <span style={{ color: '#fbbf24' }}>★ {produto.rating?.rate}</span>
           <span style={{ color: '#ffb3d1' }}>({produto.rating?.count} avaliações)</span>
        </div>

        <div style={{ marginTop: '30px', display: 'flex', gap: '20px' }}>
          <button style={{
            background: 'linear-gradient(135deg, #ff006e, #ff4d94)',
            color: 'white',
            border: 'none',
            padding: '18px 40px',
            borderRadius: '20px',
            fontWeight: 'bold',
            cursor: 'pointer',
            flex: 1,
            boxShadow: '0 10px 20px rgba(255, 0, 110, 0.3)'
          }}>
            ADICIONAR AO CARRINHO
          </button>
          
          <Link to="/" className="back-button">
            ← Voltar
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DetalhesProduto;