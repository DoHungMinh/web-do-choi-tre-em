import React from 'react';
import { Star, Heart, ShoppingCart, Play, Users, Award, Building, Zap, Mail, Phone, MapPin } from 'lucide-react';

function App() {
  const products = [
    {
      id: 1,
      name: "LEGO City Fire Station",
      price: "$89.99",
      image: "https://images.pexels.com/photos/4491461/pexels-photo-4491461.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      description: "Exciting fire station with vehicles and firefighter minifigures",
      ageRange: "6-12"
    },
    {
      id: 2,
      name: "LEGO Creator Castle",
      price: "$129.99",
      image: "https://images.pexels.com/photos/4491459/pexels-photo-4491459.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      description: "Medieval castle with knights, dragons and adventure elements",
      ageRange: "8-14"
    },
    {
      id: 3,
      name: "LEGO Friends Treehouse",
      price: "$79.99",
      image: "https://images.pexels.com/photos/4491462/pexels-photo-4491462.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4,
      description: "Beautiful treehouse with friends figures and accessories",
      ageRange: "6-12"
    },
    {
      id: 4,
      name: "LEGO Technic Race Car",
      price: "$159.99",
      image: "https://images.pexels.com/photos/4491460/pexels-photo-4491460.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      description: "Advanced race car with working mechanisms and details",
      ageRange: "10-16"
    },
    {
      id: 5,
      name: "LEGO Space Explorer Set",
      price: "$99.99",
      image: "https://images.pexels.com/photos/4491463/pexels-photo-4491463.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      description: "Space adventures with rockets, astronauts and alien figures",
      ageRange: "7-14"
    },
    {
      id: 6,
      name: "LEGO Princess Castle",
      price: "$119.99",
      image: "https://images.pexels.com/photos/4491464/pexels-photo-4491464.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4,
      description: "Magical princess castle with carriages and royal figures",
      ageRange: "5-12"
    }
  ];

  const benefits = [
    {
      icon: Building,
      title: "Creativity & Imagination",
      description: "Build anything you can imagine with endless possibilities"
    },
    {
      icon: Users,
      title: "Social Skills",
      description: "Play together, share ideas, and build friendships"
    },
    {
      icon: Zap,
      title: "Problem Solving",
      description: "Develop logical thinking and engineering skills"
    },
    {
      icon: Award,
      title: "Achievement",
      description: "Feel proud of completing challenging builds"
    }
  ];

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={16}
        className={`${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Building className="h-8 w-8 text-red-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-red-500 to-blue-600 bg-clip-text text-transparent">
                LEGO World
              </span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Trang chủ</a>
              <a href="#products" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Sản phẩm</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Giới thiệu</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Liên hệ</a>
              <button className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-2 rounded-full font-semibold hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all duration-200 shadow-lg">
                <ShoppingCart className="inline-block w-4 h-4 mr-2" />
                Giỏ hàng
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
                Thế Giới
                <span className="bg-gradient-to-r from-red-500 via-yellow-500 to-blue-600 bg-clip-text text-transparent block">
                  LEGO
                </span>
                Kỳ Diệu!
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Khám phá vô số khả năng sáng tạo với bộ sưu tập LEGO đa dạng. 
                Xây dựng, khám phá và biến giấc mơ thành hiện thực!
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all duration-200 shadow-lg">
                  <Play className="inline-block w-5 h-5 mr-2" />
                  Khám phá ngay
                </button>
                <button className="border-2 border-blue-500 text-blue-500 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-500 hover:text-white transition-all duration-200">
                  <Heart className="inline-block w-5 h-5 mr-2" />
                  Yêu thích
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-red-400/20 to-blue-400/20 rounded-3xl blur-3xl"></div>
              <img 
                src="https://images.pexels.com/photos/4491461/pexels-photo-4491461.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="LEGO Hero"
                className="relative rounded-3xl shadow-2xl w-full h-96 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Bộ Sưu Tập
              <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent"> Tuyệt Vời</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Từ lâu đài cổ tích đến tàu vũ trụ, chúng tôi có mọi thứ để thỏa mãn trí tưởng tượng của bé
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div 
                key={product.id}
                className="bg-white rounded-3xl shadow-xl p-6 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {product.ageRange} tuổi
                    </span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {product.description}
                  </p>
                  <div className="flex items-center space-x-2">
                    {renderStars(product.rating)}
                    <span className="text-sm text-gray-500">({product.rating}/5)</span>
                  </div>
                  <div className="flex justify-between items-center pt-4">
                    <span className="text-2xl font-bold text-red-500">{product.price}</span>
                    <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg">
                      <ShoppingCart className="inline-block w-4 h-4 mr-2" />
                      Mua ngay
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="about" className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Tại Sao Chọn LEGO?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              LEGO không chỉ là đồ chơi, mà là công cụ phát triển toàn diện cho trẻ em
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{benefit.title}</h3>
                <p className="text-blue-100 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Bắt Đầu Cuộc Phiêu Lưu LEGO!
          </h2>
          <p className="text-xl text-yellow-100 mb-8 leading-relaxed">
            Tham gia cùng hàng triệu trẻ em trên thế giới trong hành trình khám phá và sáng tạo không giới hạn
          </p>
          <button className="bg-white text-red-500 px-12 py-4 rounded-full font-bold text-xl hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-2xl">
            <Play className="inline-block w-6 h-6 mr-3" />
            Mua sắm ngay
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <Building className="h-8 w-8 text-red-500" />
                <span className="text-2xl font-bold">LEGO World</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Mang đến niềm vui và sự sáng tạo cho trẻ em qua những bộ đồ chơi LEGO chất lượng cao.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-6">Liên kết nhanh</h3>
              <ul className="space-y-3">
                <li><a href="#home" className="text-gray-400 hover:text-white transition-colors">Trang chủ</a></li>
                <li><a href="#products" className="text-gray-400 hover:text-white transition-colors">Sản phẩm</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">Giới thiệu</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Liên hệ</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-6">Hỗ trợ</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Hướng dẫn</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Chính sách</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Bảo hành</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-6">Liên hệ</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-red-500" />
                  <span className="text-gray-400">1900 1234</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-red-500" />
                  <span className="text-gray-400">info@legoworld.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-red-500" />
                  <span className="text-gray-400">Hà Nội, Việt Nam</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 mt-12 text-center">
            <p className="text-gray-400">
              © 2025 LEGO World. Tất cả quyền được bảo lưu. Made with ❤️ for kids.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;