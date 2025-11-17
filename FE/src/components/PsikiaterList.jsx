import React, { useState, useEffect } from "react";
import { psikiaterAPI } from "../services/api";

const PsikiaterList = ({ onEdit, refresh }) => {
  const [psikiater, setPsikiater] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPsikiater();
  }, [refresh]);

  const fetchPsikiater = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log("🔄 Fetching data psikiater...");

      const response = await psikiaterAPI.getAll();
      console.log("✅ Data received:", response.data);
      setPsikiater(response.data);
    } catch (err) {
      console.error("❌ Error fetching psikiater:", err);
      setError(
        "Gagal memuat data psikiater. Pastikan backend server berjalan."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus psikiater ini?")) {
      try {
        await psikiaterAPI.delete(id);
        fetchPsikiater();
      } catch (error) {
        console.error("Error deleting psikiater:", error);
        alert(
          "Gagal menghapus psikiater: " +
            (error.response?.data?.message || error.message)
        );
      }
    }
  };

  if (loading) {
    return (
      <div className="bg-white shadow-lg rounded-lg p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Memuat data psikiater...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white shadow-lg rounded-lg p-8 text-center">
        <div className="text-red-500 text-6xl mb-4">⚠️</div>
        <h3 className="text-xl font-semibold text-red-600 mb-2">Error</h3>
        <p className="text-gray-600 mb-4">{error}</p>
        <button
          onClick={fetchPsikiater}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  if (psikiater.length === 0) {
    return (
      <div className="bg-white shadow-lg rounded-lg p-8 text-center">
        <div className="text-gray-400 text-6xl mb-4">📝</div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">
          Belum ada data psikiater
        </h3>
        <p className="text-gray-500">
          Klik tombol "Tambah Psikiater" untuk menambahkan data pertama.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden">
      <div className="px-6 py-4 bg-blue-600 text-white">
        <h2 className="text-xl font-bold">Daftar Psikiater</h2>
        <p className="text-blue-100 text-sm">
          {psikiater.length} psikiater ditemukan
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nama
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Spesialisasi
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Pengalaman
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Biaya
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rating
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {psikiater.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-gray-50 transition duration-150"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {item.nama}
                  </div>
                  <div className="text-sm text-gray-500">{item.email}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {item.spesialisasi}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {item.pengalaman} tahun
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    Rp {item.biaya?.toLocaleString("id-ID")}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-sm text-gray-900 mr-1">
                      {item.rating}
                    </span>
                    <span className="text-yellow-500">⭐</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => onEdit(item)}
                    className="text-blue-600 hover:text-blue-900 mr-3 bg-blue-50 px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-red-600 hover:text-red-900 bg-red-50 px-3 py-1 rounded"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PsikiaterList;
