import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function ListaProdutos() {
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((dados) => setProdutos(dados))
      .catch(() => console.log('Erro ao carregar'));
  }, []);

  const styles = {
    container: { 
      maxWidth: '1200px', 
      margin: '0 auto', 
      padding: '40px 20px', 
      backgroundColor: '#1a050d', 
      minHeight: '100vh' 
    },
    title: { 
      textAlign: 'center', 
      color: '#ff006e', 
      fontSize: '2.5rem', 
      fontWeight: '800', 
      textTransform: 'uppercase', 
      marginBottom: '50px', 
      fontFamily: 'sans-serif' 
    },
    grid: { 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
      gap: '30px' 
    },
    card: { 
      backgroundColor: '#2d0a15', 
      border: '1px solid #4c0519', 
      borderRadius: '30px', 
      padding: '20px', 
      textAlign: 'center', 
      display: 'flex', 
      flexDirection: 'column', 
      boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
      transition: 'transform 0.3s'
    },
    imgBox: { 
      backgroundColor: '#fff', 
      borderRadius: '20px', 
      height: '200px', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '15px', 
      marginBottom: '20px' 
    },
    name: { 
      fontSize: '0.9rem', 
      color: '#ffb3d1', 
      fontWeight: '400', 
      height: '40px', 
      overflow: 'hidden', 
      marginBottom: '10px', 
      fontFamily: 'sans-serif' 
    },
    price: { 
      fontSize: '1.5rem', 
      fontWeight: '600', 
      color: '#ff4d94', 
      margin: '10px 0', 
      fontFamily: 'sans-serif' 
    },
    button: { 
      marginTop: 'auto', 
      background: 'linear-gradient(135deg, #ff006e 0%, #ff4d94 100%)', 
      color: '#fff', 
      textDecoration: 'none', 
      padding: '15px', 
      borderRadius: '18px', 
      fontWeight: 'bold', 
      fontSize: '0.8rem', 
      letterSpacing: '1px',
      textAlign: 'center'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Fashion Store 🛍️</h1>
      
      <div style={styles.grid}>
        {produtos.map((p) => (
          <div key={p.id} style={styles.card}>
            <div style={styles.imgBox}>
              <img src={p.image} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} alt={p.title} />
            </div>

            <h3 style={styles.name}>{p.title}</h3>
            <p style={styles.price}>R$ {p.price.toFixed(2)}</p>

            <Link to={`/produtos/${p.id}`} style={styles.button}>
              ADICIONAR À SACOLA
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListaProdutos;