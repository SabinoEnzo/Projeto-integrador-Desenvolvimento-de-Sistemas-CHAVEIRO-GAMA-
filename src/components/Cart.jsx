import React from 'react';

const Cart = ({ isOpen, onClose, cartItems, onRemoveFromCart, onCheckout }) => {
  if (!isOpen) return null;

  const formatPrice = (value) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // 🚀 NOVA FUNÇÃO: Gera a mensagem e abre o WhatsApp
  const handleWhatsAppCheckout = () => {
    // 1. Defina o número do Chaveiro Gama (Com o 55 do Brasil + DDD + Número)
    const numeroWhatsApp = "5511937551523"; 

    // 2. Construção do cabeçalho da mensagem
    let texto = "Olá, Chaveiro Gama! Gostaria de fazer um pedido dos seguintes itens:\n\n";

    // 3. Loop pelos itens do carrinho formatando cada linha
    cartItems.forEach(item => {
      texto += `▪ ${item.quantity}x ${item.name} - ${formatPrice(item.price * item.quantity)}\n`;
    });

    // 4. Adição do total e rodapé
    texto += `\n*Total Estimado:* ${formatPrice(total)}\n\n`;
    texto += "Como podemos prosseguir?";

    // 5. Codificação para URL (transforma espaços e quebras de linha no formato web)
    const textoCodificado = encodeURIComponent(texto);
    const url = `https://wa.me/${numeroWhatsApp}?text=${textoCodificado}`;

    // 6. Abre o WhatsApp em uma nova aba
    window.open(url, '_blank');

    // 7. Chama a função onCheckout (que vem do App.jsx) para esvaziar o carrinho
    if (onCheckout) {
      onCheckout();
    }
  };

  return (
    <div className={`modal cart-modal ${isOpen ? 'active' : ''}`} id="cartModal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="modal-close" onClick={onClose}>×</span>
        <h3 className="cart-title">Meu Carrinho</h3>
        
        <div className="cart-body">
          {cartItems.length === 0 ? (
            <p>Seu carrinho está vazio.</p>
          ) : (
            <ul className="cart-items-list">
              {cartItems.map(item => (
                <li key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <p className="cart-item-name">{item.name}</p>
                    <p className="cart-item-price">
                      {item.quantity} x {formatPrice(item.price)}
                    </p>
                  </div>
                  <button 
                    className="cart-item-remove"
                    onClick={() => onRemoveFromCart(item.id)}
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <h4 className="cart-total">Total: {formatPrice(total)}</h4>
            {/* O onClick agora chama a nossa nova função do WhatsApp */}
            <button className="btn btn-primary" onClick={handleWhatsAppCheckout}>
              Finalizar Compra
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;