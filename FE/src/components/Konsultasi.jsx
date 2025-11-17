import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const Konsultasi = () => {
  const { user } = useAuth();
  const [psikiater, setPsikiater] = useState([]);
  const [selectedPsikiater, setSelectedPsikiater] = useState(null);
  const [formData, setFormData] = useState({
    tanggal: '',
    jam: '',
    keluhan: ''
  });

  // Mock data psikiater
  useEffect(() => {
    const mockPsikiater = [
      {
        id: 1,
        nama: "Dr. Sarah Wijaya, Sp.KJ",
        spesialisasi: "Depresi dan Anxiety",
        pengalaman: 8,
        biaya: 350000,
        rating: 4.8,
        jadwal: ["Senin 09:00-17:00", "Rabu 09:00-17:00"]
      },
      {
        id: 2,
        nama: "Dr. Budi Santoso, Sp.KJ",
        spesialisasi: "Trauma dan PTSD",
        pengalaman: 12,
        biaya: 400000,
        rating: 4.9,
        jadwal: ["Selasa 10:00-18:00", "Kamis 10:00-18:00"]
      },
      {
        id: 3,
        nama: "Dr. Maya Sari, Sp.KJ",
        spesialisasi: "Gangguan Mood",
        pengalaman: 6,
        biaya: 300000,
        rating: 4.7,
        jadwal: ["Senin 08:00-16:00", "Jumat 08:00-16:00"]
      }
    ];
    setPsikiater(mockPsikiater);
  }, []);

  const handlePsikiaterSelect = (psikiater) => {
    setSelectedPsikiater(psikiater);
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleBooking = (e) => {
    e.preventDefault();
    alert(`Konsultasi dengan ${selectedPsikiater.nama} berhasil dipesan!\nTanggal: ${formData.tanggal}\nJam: ${formData.jam}`);
    // Reset form
    setSelectedPsikiater(null);
    setFormData({ tanggal: '', jam: '', keluhan: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">Konsultasi dengan Psikiater</h1>
        
        {!selectedPsikiater ? (
          // List Psikiater untuk dipilih
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {psikiater.map((p) => (
              <div key={p.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition duration-200">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-blue-600 text-xl">👨‍⚕️</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800">{p.nama}</h3>
                  <p className="text-gray-600">{p.spesialisasi}</p>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Pengalaman:</span>
                    <span className="font-semibold">{p.pengalaman} tahun</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rating:</span>
                    <span className="text-yellow-500">⭐ {p.rating}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Biaya:</span>
                    <span className="text-blue-600 font-semibold">Rp {p.biaya.toLocaleString()}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-700 mb-2">Jadwal Praktik:</h4>
                  {p.jadwal.map((jadwal, index) => (
                    <div key={index} className="text-sm text-gray-600 bg-gray-50 p-2 rounded mb-1">
                      {jadwal}
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handlePsikiaterSelect(p)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                >
                  Pilih Psikiater
                </button>
              </div>
            ))}
          </div>
        ) : (
          // Form Booking
          <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">Booking Konsultasi</h2>
              <button
                onClick={() => setSelectedPsikiater(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ← Kembali
              </button>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <h3 className="font-semibold text-blue-800 mb-2">Psikiater Terpilih:</h3>
              <p className="text-blue-700">{selectedPsikiater.nama}</p>
              <p className="text-blue-600 text-sm">{selectedPsikiater.spesialisasi}</p>
              <p className="text-blue-600 text-sm">Biaya: Rp {selectedPsikiater.biaya.toLocaleString()}</p>
            </div>

            <form onSubmit={handleBooking} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tanggal Konsultasi
                </label>
                <input
                  type="date"
                  name="tanggal"
                  value={formData.tanggal}
                  onChange={handleFormChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jam Konsultasi
                </label>
                <input
                  type="time"
                  name="jam"
                  value={formData.jam}
                  onChange={handleFormChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Keluhan / Permasalahan
                </label>
                <textarea
                  name="keluhan"
                  value={formData.keluhan}
                  onChange={handleFormChange}
                  rows="4"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ceritakan keluhan atau permasalahan yang Anda alami..."
                ></textarea>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-semibold text-yellow-800 mb-2">Informasi Pembayaran:</h4>
                <p className="text-yellow-700">Total Biaya: <strong>Rp {selectedPsikiater.biaya.toLocaleString()}</strong></p>
                <p className="text-yellow-600 text-sm">Pembayaran dapat dilakukan via transfer bank atau e-wallet</p>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-200"
              >
                Konfirmasi Booking
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Konsultasi;