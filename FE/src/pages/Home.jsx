import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Home = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleKonsultasiClick = () => {
    if (isAuthenticated) {
      // Jika sudah login, arahkan ke halaman konsultasi
      navigate('/konsultasi');
    } else {
      // Jika belum login, arahkan ke halaman login
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Kesehatan Mental Dimulai dari Sini</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Temukan psikiater profesional terbaik untuk mendukung perjalanan kesehatan mental Anda.
          </p>
          <div className="space-x-4">
            <Link 
              to="/psikiater" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-200"
            >
              Cari Psikiater
            </Link>
            <button
              onClick={handleKonsultasiClick}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition duration-200"
            >
              Konsultasi Sekarang
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Mengapa Memilih Kami?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 text-2xl">👨‍⚕️</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Psikiater Berpengalaman</h3>
              <p className="text-gray-600">
                Tim psikiater kami memiliki pengalaman luas dan sertifikasi profesional.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-2xl">💻</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Konsultasi Online</h3>
              <p className="text-gray-600">
                Layanan konsultasi dari mana saja, kapan saja dengan platform yang aman.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 text-2xl">🔒</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Privasi Terjaga</h3>
              <p className="text-gray-600">
                Data dan percakapan Anda dijamin kerahasiaannya dengan sistem keamanan terbaik.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Psikiater Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Psikiater Terpercaya</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 text-2xl">👩‍⚕️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Dr. Sarah Wijaya</h3>
              <p className="text-gray-600 mb-3">Spesialis Depresi & Anxiety</p>
              <div className="flex justify-center items-center mb-3">
                <span className="text-yellow-500">⭐ 4.8</span>
                <span className="text-gray-400 mx-2">•</span>
                <span className="text-gray-600">8 tahun</span>
              </div>
              <p className="text-blue-600 font-semibold">Rp 350.000</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-2xl">👨‍⚕️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Dr. Budi Santoso</h3>
              <p className="text-gray-600 mb-3">Spesialis Trauma & PTSD</p>
              <div className="flex justify-center items-center mb-3">
                <span className="text-yellow-500">⭐ 4.9</span>
                <span className="text-gray-400 mx-2">•</span>
                <span className="text-gray-600">12 tahun</span>
              </div>
              <p className="text-blue-600 font-semibold">Rp 400.000</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 text-2xl">👩‍⚕️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Dr. Maya Sari</h3>
              <p className="text-gray-600 mb-3">Spesialis Gangguan Mood</p>
              <div className="flex justify-center items-center mb-3">
                <span className="text-yellow-500">⭐ 4.7</span>
                <span className="text-gray-400 mx-2">•</span>
                <span className="text-gray-600">6 tahun</span>
              </div>
              <p className="text-blue-600 font-semibold">Rp 300.000</p>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <button
              onClick={handleKonsultasiClick}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
            >
              Lihat Semua Psikiater
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;