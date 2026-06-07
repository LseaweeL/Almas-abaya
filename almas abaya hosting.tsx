import React, { useState, useEffect } from 'react';
import { ShoppingCart, X, Lock, LogOut, Plus, Trash2, Eye, EyeOff } from 'lucide-react';

export default function AlmasAbayaStore() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [adminLogin, setAdminLogin] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Abaya Classique Noire',
      price: 4500,
      image: 'https://images.unsplash.com/photo-1564439881143-e3fcb1cd0d93?w=500&h=500&fit=crop',
      description: 'Élégante et intemporelle',
      colors: ['Noir', 'Gris', 'Marron']
    },
    {
      id: 2,
      name: 'Abaya Grise Moderne',
      price: 5000,
      image: 'https://images.unsplash.com/photo-1617621840575-eeb9e16f0af0?w=500&h=500&fit=crop',
      description: 'Design contemporain',
      colors: ['Gris', 'Noir', 'Beige']
    },
    {
      id: 3,
      name: 'Abaya Marron Velours',
      price: 5500,
      image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=500&h=500&fit=crop',
      description: 'Texture premium',
      colors: ['Marron', 'Noir', 'Gris']
    },
    {
      id: 4,
      name: 'Abaya Brodée Or',
      price: 6500,
      image: 'https://images.unsplash.com/photo-1595777707802-41d339d60280?w=500&h=500&fit=crop',
      description: 'Luxe avec détails brodés',
      colors: ['Noir', 'Marron', 'Gris', 'Beige']
    }
  ]);

  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    image: '',
    description: '',
    colors: ''
  });

  const [selectedColor, setSelectedColor] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    state: '',
    city: '',
    size: 'M'
  });

  // Keyboard shortcut for admin (Ctrl+Alt+A)
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey && e.altKey && e.key === 'A') {
        e.preventDefault();
        setShowAdminPanel(true);
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const algeriaCities = {
    'Alger': ['Alger Centre', 'Ben Aknoun', 'Bab El Oued', 'Casbah', 'Bouzaréah'],
    'Oran': ['Oran Centre', 'Bir El Djir', 'Es Senia', 'Gdyel', 'Sidi Chami'],
    'Constantine': ['Constantine Centre', 'Ain Abid', 'Hamma Bouziane', 'Zighoud Youcef'],
    'Tlemcen': ['Tlemcen', 'Sebdou', 'Ouled Mimoun', 'Chetouane'],
    'Tizi Ouzou': ['Tizi Ouzou', 'Draâ El Mizan', 'Freha', 'Azazga', 'Boumerdès'],
    'Béjaïa': ['Béjaïa', 'Aokas', 'Timezrit', 'Akbou'],
    'Blida': ['Blida', 'Bougara', 'Chiffa', 'Larbaa'],
    'Bouira': ['Bouira', 'Aïn Bessem', 'Lakhdaria', 'Thermès'],
    'Batna': ['Batna', 'Arris', 'Tazoult', 'Timgad'],
    'Sétif': ['Sétif Centre', 'Aïn Oulmène', 'Béni Aziz', 'Aïn Arnat'],
    'Annaba': ['Annaba Centre', 'El Bouni', 'Sidi Amir', 'Chetaibi'],
    'Skikda': ['Skikda Centre', 'Collo', 'Azzaba', 'Tamanrasset'],
    'Saïda': ['Saïda', 'Ouled Brahim', 'Youcef Kechkchouch', 'Tirni'],
    'Mascara': ['Mascara', 'Ain Frah', 'Ghriss', 'Sidi Boussaid'],
    'Mostaganem': ['Mostaganem', 'Aïn Tédelès', 'Hassi Mameche', 'Mazagran'],
    'Tiaret': ['Tiaret', 'Sougueur', 'Mechrâ Sfa', 'Tahmar'],
    'Laghouat': ['Laghouat', 'Aflu', 'Tamanrasset', 'Gognat'],
    'Ouargla': ['Ouargla', 'Hassi Messaoud', 'Touggourt', 'El Rhouïs'],
    'Illizi': ['Illizi', 'Djanet', 'Ghat', 'Djanet'],
    'El Oued': ['El Oued', 'Guemar', 'Robbah', 'Hassi Khalifa'],
    'Touggourt': ['Touggourt', 'El Hamel', 'Negrine', 'Teguantour'],
    'Adrar': ['Adrar', 'Aoulef', 'Araouane', 'In Gall'],
    'Tamanrasset': ['Tamanrasset', 'Tin Zaouaten', 'Abalessa', 'In Guezzam'],
    'Guelma': ['Guelma', 'Belkheir', 'Khenchela', 'Medjez Amar'],
    'Khenchela': ['Khenchela', 'Babar', 'Ain Touila', 'Houanet'],
    'Souk Ahras': ['Souk Ahras', 'Youkous', 'Oum El Bouaghi', 'Mecheria'],
    'Medea': ['Medea', 'Ksar El Boukhari', 'Souagui', 'Ouzera'],
    'Tebessa': ['Tebessa', 'El Ouenza', 'Ain Zerga', 'Stah'],
    'Tipaza': ['Tipaza', 'Cherchell', 'Hadjout', 'Sidi Ghiles'],
    'Mila': ['Mila', 'Tassademt', 'Oued Athmania', 'Chigara'],
    'Aïn Defla': ['Khemis Miliana', 'Aïn Defla', 'Rouina', 'Sidi Lakhdar'],
    'Relizane': ['Relizane', 'Oued Rhiou', 'Sidi Khettab', 'Gouraya'],
    'Boumerdès': ['Boumerdès', 'Corso', 'Thenia', 'Dellys'],
    'El Bayadh': ['El Bayadh', 'Brezina', 'Ould Sidi Brahim', 'Reguiba'],
    'Bordj Bou Arreridj': ['Bordj Bou Arreridj', 'El Achir', 'Ras El Oued', 'Sidi Khaled'],
    'Ouled Djellal': ['Ouled Djellal', 'Sidi Khaled', 'Doui Thile', 'Brezina'],
    'Béni Abbès': ['Béni Abbès', 'Abadla', 'Tamanrasset', 'Tabelbala'],
    'In Salah': ['In Salah', 'Foggaret Ez Zoua', 'Aïn Salah', 'Ouled Ali'],
    'In Guezzam': ['In Guezzam', 'Araouane', 'Araouane', 'Araouane'],
    'Djanet': ['Djanet', 'Tin Djoumazine', 'Tin Merzouga', 'Araouane'],
  };

  const addToCart = (product) => {
    const color = selectedColor[product.id] || product.colors[0];
    const cartItemKey = `${product.id}-${color}`;
    const existingItem = cart.find(item => item.cartKey === cartItemKey);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.cartKey === cartItemKey
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { 
        ...product, 
        quantity: 1, 
        selectedColor: color,
        cartKey: cartItemKey 
      }]);
    }
  };

  const removeFromCart = (cartKey) => {
    setCart(cart.filter(item => item.cartKey !== cartKey));
  };

  const updateQuantity = (cartKey, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartKey);
    } else {
      setCart(cart.map(item =>
        item.cartKey === cartKey ? { ...item, quantity } : item
      ));
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminUsername === 'almas445' && adminPassword === 'almasadmin1') {
      setAdminLogin(true);
      setAdminUsername('');
      setAdminPassword('');
    } else {
      alert('Identifiants incorrects');
    }
  };

  const addProduct = (e) => {
    e.preventDefault();
    if (newProduct.name && newProduct.price && newProduct.image && newProduct.description && newProduct.colors) {
      const colorArray = newProduct.colors.split(',').map(c => c.trim());
      setProducts([...products, {
        id: Date.now(),
        name: newProduct.name,
        price: parseInt(newProduct.price),
        image: newProduct.image,
        description: newProduct.description,
        colors: colorArray
      }]);
      setNewProduct({ name: '', price: '', image: '', description: '', colors: '' });
      alert('Produit ajouté avec succès!');
    } else {
      alert('Veuillez remplir tous les champs');
    }
  };

  const deleteProduct = (productId) => {
    setProducts(products.filter(p => p.id !== productId));
  };

  const handleCheckoutChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'state' && { city: '' })
    }));
  };

  // Save order to Google Sheets
  const saveOrderToSheet = async (orderData) => {
    try {
      // Replace with your Google Sheets Web App URL
      const googleSheetURL = 'https://script.google.com/macros/d/YOUR_DEPLOYMENT_ID/usercopy';
      
      const response = await fetch(googleSheetURL, {
        method: 'POST',
        body: JSON.stringify(orderData),
      });
      
      console.log('Order saved to Google Sheets');
    } catch (error) {
      console.log('Order data (backup):', orderData);
    }
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.state || !formData.city) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    setIsSubmittingOrder(true);

    const orderData = {
      timestamp: new Date().toLocaleString('fr-FR'),
      name: formData.name,
      phone: formData.phone,
      state: formData.state,
      city: formData.city,
      size: formData.size,
      items: cart.map(item => `${item.name} (${item.selectedColor}) x${item.quantity}`).join(' | '),
      itemDetails: JSON.stringify(cart.map(item => ({
        name: item.name,
        color: item.selectedColor,
        quantity: item.quantity,
        price: item.price,
        subtotal: item.price * item.quantity
      }))),
      total: cartTotal,
      status: 'Nouvelle commande'
    };

    // Save to Google Sheets
    await saveOrderToSheet(orderData);

    const orderSummary = `
📋 COMMANDE ALMAS ABAYA
━━━━━━━━━━━━━━━━━━━━━
👤 Nom: ${formData.name}
📱 Téléphone: ${formData.phone}
📍 État: ${formData.state}
🏙️ Ville: ${formData.city}

ARTICLES COMMANDÉS:
${cart.map(item => `- ${item.name} (${item.selectedColor}) x${item.quantity} - ${(item.price * item.quantity).toLocaleString()} DZD`).join('\n')}

💰 TOTAL: ${cartTotal.toLocaleString()} DZD
━━━━━━━━━━━━━━━━━━━━━
✅ Merci pour votre commande!
Nous vous contacterons bientôt.
    `;
    
    alert(orderSummary);
    
    setCart([]);
    setShowCheckout(false);
    setFormData({ name: '', phone: '', state: '', city: '', size: 'M' });
    setIsSubmittingOrder(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@300;400;600;700&display=swap');
        
        * { font-family: 'Poppins', sans-serif; }
        h1, h2, h3 { font-family: 'Playfair Display', serif; }

        @keyframes slideDown {
          from { transform: translateY(-30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        @keyframes pulse-subtle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }

        .animate-slide-down { animation: slideDown 0.6s ease-out; }
        .animate-fade-in { animation: fadeIn 0.8s ease-out; }
        .animate-slide-up { animation: slideUp 0.6s ease-out; }
        .animate-scale-in { animation: scaleIn 0.5s ease-out; }
        .animate-pulse-subtle { animation: pulse-subtle 2s ease-in-out infinite; }

        .product-card {
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .product-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }

        @media (max-width: 640px) {
          .product-card:hover {
            transform: translateY(-6px);
          }
        }

        .product-image {
          overflow: hidden;
          position: relative;
        }

        .product-image img {
          transition: transform 0.5s ease;
          object-fit: cover;
          width: 100%;
          height: 100%;
        }

        .product-card:hover .product-image img {
          transform: scale(1.08);
        }

        .shine-effect {
          position: relative;
          overflow: hidden;
        }

        .shine-effect::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          animation: shine 3s infinite;
        }

        @keyframes shine {
          0% { left: -100%; }
          100% { left: 100%; }
        }

        @media (max-width: 768px) {
          h1 { font-size: 2.25rem !important; }
          h2 { font-size: 1.875rem !important; }
        }
      `}</style>

      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-40 animate-slide-down">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="text-lg sm:text-3xl font-bold text-amber-700 animate-fade-in truncate">
              ✨ ALMAS
            </div>
            <button
              onClick={() => setShowCart(!showCart)}
              className="relative p-2 sm:p-3 hover:bg-amber-100 rounded-full transition-all duration-300 animate-fade-in"
            >
              <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-amber-700" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center animate-pulse-subtle">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50 py-12 sm:py-20 px-3 sm:px-4 animate-fade-in">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-12 items-center">
            <div className="animate-slide-up">
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
                Abaya <span className="text-amber-600">Élégance</span>
              </h1>
              <p className="text-lg sm:text-2xl text-amber-700 font-semibold mb-3">
                ⭐ Les meilleures abayas en Algérie
              </p>
              <p className="text-base sm:text-lg text-gray-700 mb-6 sm:mb-8">
                Plus de <span className="font-bold text-amber-600">500+ clients satisfaits</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="bg-white px-4 py-3 sm:px-6 sm:py-4 rounded-lg shadow-md border-l-4 border-amber-600">
                  <p className="text-xs sm:text-sm text-gray-600">Livraison</p>
                  <p className="text-sm sm:text-lg font-bold text-gray-900">Partout Algérie</p>
                </div>
                <div className="bg-white px-4 py-3 sm:px-6 sm:py-4 rounded-lg shadow-md border-l-4 border-amber-600">
                  <p className="text-xs sm:text-sm text-gray-600">Qualité</p>
                  <p className="text-sm sm:text-lg font-bold text-gray-900">Premium 100%</p>
                </div>
              </div>
            </div>
            <div className="animate-scale-in hidden md:block">
              <div className="bg-gradient-to-br from-amber-200 to-orange-200 rounded-3xl aspect-square flex items-center justify-center text-8xl shine-effect">
                👗
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-white py-8 sm:py-12 px-3 sm:px-4 border-t-2 border-amber-600">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3 gap-4 sm:gap-8 text-center animate-fade-in">
            <div>
              <p className="text-2xl sm:text-4xl font-bold text-amber-600">500+</p>
              <p className="text-xs sm:text-base text-gray-700 mt-1 sm:mt-2">Clients</p>
            </div>
            <div>
              <p className="text-2xl sm:text-4xl font-bold text-amber-600">100%</p>
              <p className="text-xs sm:text-base text-gray-700 mt-1 sm:mt-2">Qualité</p>
            </div>
            <div>
              <p className="text-2xl sm:text-4xl font-bold text-amber-600">24/7</p>
              <p className="text-xs sm:text-base text-gray-700 mt-1 sm:mt-2">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 py-12 sm:py-20">
        <div className="mb-8 sm:mb-12 animate-slide-up">
          <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-2">Collections</h2>
          <p className="text-gray-600 text-sm sm:text-lg">Abayas élégantes et intemporelles</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="product-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-200 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="product-image h-48 sm:h-64 overflow-hidden bg-gray-200">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1564439881143-e3fcb1cd0d93?w=500&h=500&fit=crop'; }}
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-base sm:text-xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
                  {product.description}
                </p>

                {/* Color Selection */}
                <div className="mb-4">
                  <label className="text-xs sm:text-sm font-semibold text-gray-700 block mb-2">Couleur:</label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor({...selectedColor, [product.id]: color})}
                        className={`px-2 sm:px-3 py-1 text-xs sm:text-sm rounded-full transition-all ${
                          (selectedColor[product.id] || product.colors[0]) === color
                            ? 'bg-amber-600 text-white font-semibold'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center mb-3 sm:mb-4">
                  <span className="text-xl sm:text-3xl font-bold text-amber-600">
                    {product.price.toLocaleString()} DZD
                  </span>
                </div>
                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold py-2 sm:py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md text-sm sm:text-base"
                >
                  Ajouter au panier
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-12 sm:py-20 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-8 sm:mb-16">Pourquoi nous choisir?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {[
              { icon: '✨', title: 'Qualité', desc: 'Meilleure qualité' },
              { icon: '🚚', title: 'Livraison', desc: 'Partout en Algérie' },
              { icon: '💯', title: 'Satisfaction', desc: 'Garantie 100%' }
            ].map((feature, idx) => (
              <div 
                key={idx}
                className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center animate-slide-up"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <p className="text-4xl sm:text-5xl mb-4">{feature.icon}</p>
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-sm sm:text-base text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-white py-12 sm:py-16 px-3 sm:px-4 border-t-2 border-amber-600">
        <div className="max-w-7xl mx-auto text-center animate-fade-in">
          <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-6 sm:mb-8">Nous Contacter</h2>
          <p className="text-xl sm:text-2xl text-amber-600 font-bold mb-2">📱 0541-86-02-43</p>
          <p className="text-gray-600 text-sm sm:text-base">24/7 Disponible</p>
        </div>
      </section>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 z-40 overflow-hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
            onClick={() => setShowCart(false)}
          />
          <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-2xl flex flex-col animate-slide-down">
            <div className="flex justify-between items-center p-4 sm:p-6 border-b-2 border-amber-600">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Panier</h2>
              <button onClick={() => setShowCart(false)} className="text-gray-600 hover:text-amber-600">
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {cart.length === 0 ? (
                <p className="text-center text-gray-400 py-8">Panier vide</p>
              ) : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.cartKey} className="bg-gray-50 rounded-lg p-4 border border-gray-200 animate-scale-in">
                      <div className="flex justify-between mb-2">
                        <div>
                          <span className="text-gray-900 font-semibold text-sm sm:text-base">{item.name}</span>
                          <p className="text-xs text-amber-600">{item.selectedColor}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.cartKey)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                            className="bg-amber-600 hover:bg-amber-700 text-white w-5 h-5 sm:w-6 sm:h-6 rounded flex items-center justify-center text-xs sm:text-sm"
                          >
                            −
                          </button>
                          <span className="text-gray-900 w-5 text-center font-semibold text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                            className="bg-amber-600 hover:bg-amber-700 text-white w-5 h-5 sm:w-6 sm:h-6 rounded flex items-center justify-center text-xs sm:text-sm"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-amber-600 font-bold text-sm sm:text-base">
                          {(item.price * item.quantity).toLocaleString()} DZD
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cart.length > 0 && (
              <div className="border-t-2 border-amber-600 p-4 sm:p-6 space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-900 font-bold text-base sm:text-lg">Total:</span>
                  <span className="text-2xl sm:text-3xl font-bold text-amber-600">
                    {cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString()} DZD
                  </span>
                </div>
                <button
                  onClick={() => {
                    setShowCart(false);
                    setShowCheckout(true);
                  }}
                  className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold py-3 sm:py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base"
                >
                  Procéder au paiement
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowCheckout(false)}
          />
          <div className="relative bg-white rounded-3xl border-2 border-amber-600 max-w-2xl w-full my-8 p-4 sm:p-8 shadow-2xl animate-scale-in max-h-96 sm:max-h-none sm:overflow-visible overflow-y-auto">
            <button
              onClick={() => setShowCheckout(false)}
              className="absolute top-4 sm:top-6 right-4 sm:right-6 text-gray-600 hover:text-amber-600"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">Confirmer votre commande</h2>

            <form onSubmit={handleSubmitOrder} className="space-y-4 sm:space-y-6">
              <div>
                <label className="block text-gray-900 font-semibold mb-2 text-sm sm:text-base">Nom complet *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleCheckoutChange}
                  required
                  className="w-full bg-gray-50 border-2 border-gray-300 rounded-lg px-4 py-2 sm:py-3 text-gray-900 placeholder-gray-400 focus:border-amber-600 focus:outline-none transition text-sm sm:text-base"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label className="block text-gray-900 font-semibold mb-2 text-sm sm:text-base">Numéro *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleCheckoutChange}
                  required
                  className="w-full bg-gray-50 border-2 border-gray-300 rounded-lg px-4 py-2 sm:py-3 text-gray-900 placeholder-gray-400 focus:border-amber-600 focus:outline-none transition text-sm sm:text-base"
                  placeholder="0541 86 02 43"
                />
              </div>

              <div>
                <label className="block text-gray-900 font-semibold mb-2 text-sm sm:text-base">État/Wilaya *</label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleCheckoutChange}
                  required
                  className="w-full bg-gray-50 border-2 border-gray-300 rounded-lg px-4 py-2 sm:py-3 text-gray-900 focus:border-amber-600 focus:outline-none transition text-sm sm:text-base"
                >
                  <option value="">Sélectionnez une wilaya</option>
                  {Object.keys(algeriaCities).sort().map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              {formData.state && (
                <div>
                  <label className="block text-gray-900 font-semibold mb-2 text-sm sm:text-base">Ville *</label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleCheckoutChange}
                    required
                    className="w-full bg-gray-50 border-2 border-gray-300 rounded-lg px-4 py-2 sm:py-3 text-gray-900 focus:border-amber-600 focus:outline-none transition text-sm sm:text-base"
                  >
                    <option value="">Sélectionnez une ville</option>
                    {algeriaCities[formData.state]?.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-gray-900 font-semibold mb-2 text-sm sm:text-base">Taille *</label>
                <div className="flex gap-2 sm:gap-3">
                  {['S', 'M', 'L', 'XL'].map(size => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, size }))}
                      className={`flex-1 py-2 px-3 rounded-lg font-bold transition-all duration-300 text-sm sm:text-base ${
                        formData.size === size
                          ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-900 border-2 border-gray-300 hover:border-amber-600'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 sm:p-6 border-2 border-amber-600">
                <h3 className="text-gray-900 font-bold mb-3 sm:mb-4 text-sm sm:text-base">Résumé:</h3>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {cart.map(item => (
                    <div key={item.cartKey} className="flex justify-between text-gray-700 text-xs sm:text-sm">
                      <span>{item.name} ({item.selectedColor}) x{item.quantity}</span>
                      <span className="font-semibold">{(item.price * item.quantity).toLocaleString()} DZD</span>
                    </div>
                  ))}
                </div>
                <div className="border-t-2 border-amber-600 mt-3 pt-3 flex justify-between">
                  <span className="text-gray-900 font-bold text-sm sm:text-base">Total:</span>
                  <span className="text-xl sm:text-3xl font-bold text-amber-600">
                    {cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString()} DZD
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmittingOrder}
                className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 disabled:opacity-50 text-white font-bold py-3 sm:py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-lg"
              >
                {isSubmittingOrder ? '⏳ Traitement...' : '✓ Confirmer la commande'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Admin Panel */}
      {showAdminPanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 bg-black/50 backdrop-blur-sm">
          {!adminLogin ? (
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border border-amber-500/30 max-w-sm w-full p-6 sm:p-8 shadow-2xl animate-scale-in">
              <div className="flex items-center justify-center mb-6 sm:mb-8">
                <Lock className="w-6 h-6 sm:w-8 sm:h-8 text-amber-500 mr-3" />
                <h2 className="text-xl sm:text-3xl font-bold text-white">Admin Login</h2>
              </div>

              <form onSubmit={handleAdminLogin} className="space-y-4 sm:space-y-6">
                <div>
                  <label className="block text-amber-300 font-semibold mb-2 text-sm sm:text-base">Username</label>
                  <input
                    type="text"
                    value={adminUsername}
                    onChange={(e) => setAdminUsername(e.target.value)}
                    className="w-full bg-slate-700 border border-amber-500/30 rounded-lg px-4 py-2 sm:py-3 text-white placeholder-amber-300/30 focus:border-amber-500 focus:outline-none transition text-sm sm:text-base"
                    placeholder="Admin username"
                  />
                </div>

                <div>
                  <label className="block text-amber-300 font-semibold mb-2 text-sm sm:text-base">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      className="w-full bg-slate-700 border border-amber-500/30 rounded-lg px-4 py-2 sm:py-3 text-white placeholder-amber-300/30 focus:border-amber-500 focus:outline-none transition text-sm sm:text-base"
                      placeholder="Admin password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-amber-400"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4 sm:w-5 sm:h-5" /> : <Eye className="w-4 h-4 sm:w-5 sm:h-5" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-2 sm:py-3 rounded-lg transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                >
                  Connexion
                </button>
              </form>

              <button
                onClick={() => setShowAdminPanel(false)}
                className="w-full mt-4 text-amber-400 hover:text-amber-300 font-semibold text-sm sm:text-base"
              >
                Fermer
              </button>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border border-amber-500/30 max-w-2xl w-full p-4 sm:p-8 shadow-2xl animate-scale-in max-h-96 sm:max-h-none overflow-y-auto sm:overflow-visible">
              <div className="flex justify-between items-center mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Produits</h2>
                <button
                  onClick={() => { setAdminLogin(false); setShowAdminPanel(false); }}
                  className="text-amber-400 hover:text-amber-300"
                >
                  <LogOut className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>

              <form onSubmit={addProduct} className="bg-slate-700 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8 space-y-3 sm:space-y-4">
                <h3 className="text-white font-bold text-base sm:text-lg mb-4">Ajouter un produit</h3>
                <input
                  type="text"
                  placeholder="Nom du produit"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  className="w-full bg-slate-600 border border-amber-500/30 rounded px-4 py-2 text-white placeholder-amber-300/30 focus:outline-none text-sm sm:text-base"
                />
                <input
                  type="number"
                  placeholder="Prix (DZD)"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                  className="w-full bg-slate-600 border border-amber-500/30 rounded px-4 py-2 text-white placeholder-amber-300/30 focus:outline-none text-sm sm:text-base"
                />
                <input
                  type="text"
                  placeholder="URL de l'image"
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                  className="w-full bg-slate-600 border border-amber-500/30 rounded px-4 py-2 text-white placeholder-amber-300/30 focus:outline-none text-xs sm:text-sm"
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                  className="w-full bg-slate-600 border border-amber-500/30 rounded px-4 py-2 text-white placeholder-amber-300/30 focus:outline-none text-sm sm:text-base"
                />
                <input
                  type="text"
                  placeholder="Couleurs: Noir, Gris, Marron"
                  value={newProduct.colors}
                  onChange={(e) => setNewProduct({...newProduct, colors: e.target.value})}
                  className="w-full bg-slate-600 border border-amber-500/30 rounded px-4 py-2 text-white placeholder-amber-300/30 focus:outline-none text-xs sm:text-sm"
                />
                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-2 rounded flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5" /> Ajouter Produit
                </button>
              </form>

              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-white font-bold text-base sm:text-lg">Produits ({products.length})</h3>
                <div className="max-h-40 overflow-y-auto space-y-2">
                  {products.map((p) => (
                    <div key={p.id} className="bg-slate-700 rounded p-3 sm:p-4 flex justify-between items-start">
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-semibold text-sm sm:text-base truncate">{p.name}</p>
                        <p className="text-amber-300 text-xs sm:text-sm">{p.price} DZD</p>
                        <p className="text-amber-200 text-xs mt-1">{p.colors.join(', ')}</p>
                      </div>
                      <button
                        onClick={() => deleteProduct(p.id)}
                        className="text-red-400 hover:text-red-300 ml-2 flex-shrink-0"
                      >
                        <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 sm:py-16 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-amber-500 mb-4">✨ ALMAS</p>
              <p className="text-gray-400 text-sm sm:text-base">Abayas premium en Algérie</p>
            </div>
            <div>
              <h4 className="font-bold text-base sm:text-lg mb-4 text-amber-500">Contact</h4>
              <p className="text-gray-400 mb-2 text-sm sm:text-base">📱 0541-86-02-43</p>
              <p className="text-gray-400 text-sm sm:text-base">24/7 Disponible</p>
            </div>
            <div>
              <h4 className="font-bold text-base sm:text-lg mb-4 text-amber-500">Livraison</h4>
              <p className="text-gray-400 mb-2 text-sm sm:text-base">🚚 Partout en Algérie</p>
              <p className="text-gray-400 text-sm sm:text-base">48-72 heures</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-xs sm:text-sm">
            <p>© 2024 Almas Abaya DZ. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
