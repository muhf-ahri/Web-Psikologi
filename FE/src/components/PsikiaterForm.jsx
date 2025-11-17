import React, { useState, useEffect } from "react";
import { psikiaterAPI } from "../services/api";

const PsikiaterForm = ({ editingPsikiater, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    nama: "",
    spesialisasi: "",
    pengalaman: "",
    email: "",
    telepon: "",
    alamat: "",
    biaya: "",
    rating: "",
    jadwal: [{ hari: "", jam: "" }],
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingPsikiater) {
      console.log("📝 Editing psikiater:", editingPsikiater);
      setFormData({
        nama: editingPsikiater.nama || "",
        spesialisasi: editingPsikiater.spesialisasi || "",
        pengalaman: editingPsikiater.pengalaman || "",
        email: editingPsikiater.email || "",
        telepon: editingPsikiater.telepon || "",
        alamat: editingPsikiater.alamat || "",
        biaya: editingPsikiater.biaya || "",
        rating: editingPsikiater.rating || "",
        jadwal: editingPsikiater.jadwal || [{ hari: "", jam: "" }],
      });
    }
  }, [editingPsikiater]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleJadwalChange = (index, field, value) => {
    const newJadwal = [...formData.jadwal];
    newJadwal[index][field] = value;
    setFormData((prev) => ({
      ...prev,
      jadwal: newJadwal,
    }));
  };

  const addJadwal = () => {
    setFormData((prev) => ({
      ...prev,
      jadwal: [...prev.jadwal, { hari: "", jam: "" }],
    }));
  };

  const removeJadwal = (index) => {
    if (formData.jadwal.length > 1) {
      setFormData((prev) => ({
        ...prev,
        jadwal: prev.jadwal.filter((_, i) => i !== index),
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log("🔄 Submitting form data:", formData);

      const dataToSend = {
        ...formData,
        pengalaman: parseInt(formData.pengalaman),
        biaya: parseFloat(formData.biaya),
        rating: parseFloat(formData.rating) || 0,
        jadwal: formData.jadwal.filter((j) => j.hari && j.jam), // Filter empty jadwal
      };

      if (editingPsikiater) {
        await psikiaterAPI.update(editingPsikiater.id, dataToSend);
      } else {
        await psikiaterAPI.create(dataToSend);
      }

      console.log("✅ Data saved successfully");
      onSave();
    } catch (error) {
      console.error("❌ Error saving psikiater:", error);
      const errorMessage =
        error.response?.data?.message || error.message || "Terjadi kesalahan";
      alert("Error: " + errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {editingPsikiater ? "Edit Psikiater" : "Tambah Psikiater Baru"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nama Lengkap
            </label>
            <input
              type="text"
              name="nama"
              value={formData.nama}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Dr. John Doe, Sp.KJ"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Spesialisasi
            </label>
            <input
              type="text"
              name="spesialisasi"
              value={formData.spesialisasi}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Depresi dan Anxiety"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pengalaman (tahun)
            </label>
            <input
              type="number"
              name="pengalaman"
              value={formData.pengalaman}
              onChange={handleChange}
              required
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="email@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Telepon
            </label>
            <input
              type="tel"
              name="telepon"
              value={formData.telepon}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="081234567890"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Biaya Konsultasi (Rp)
            </label>
            <input
              type="number"
              name="biaya"
              value={formData.biaya}
              onChange={handleChange}
              required
              min="0"
              step="1000"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating (0-5)
            </label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="5"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Alamat Praktik
          </label>
          <textarea
            name="alamat"
            value={formData.alamat}
            onChange={handleChange}
            required
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Jl. Contoh No. 123, Jakarta"
          />
        </div>

        <div className="border-t pt-6">
          <div className="flex justify-between items-center mb-4">
            <label className="block text-sm font-medium text-gray-700">
              Jadwal Praktik
            </label>
            <button
              type="button"
              onClick={addJadwal}
              className="text-sm bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600 transition duration-200"
            >
              + Tambah Jadwal
            </button>
          </div>

          {formData.jadwal.map((jadwal, index) => (
            <div key={index} className="flex gap-3 mb-3 items-center">
              <input
                type="text"
                placeholder="Hari (e.g., Senin, Selasa)"
                value={jadwal.hari}
                onChange={(e) =>
                  handleJadwalChange(index, "hari", e.target.value)
                }
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Jam (e.g., 09:00-17:00)"
                value={jadwal.jam}
                onChange={(e) =>
                  handleJadwalChange(index, "jam", e.target.value)
                }
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {formData.jadwal.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeJadwal(index)}
                  className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 transition duration-200"
                >
                  Hapus
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="flex gap-3 pt-4 border-t">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Menyimpan..." : editingPsikiater ? "Update" : "Simpan"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="bg-gray-500 text-white px-6 py-3 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition duration-200 disabled:opacity-50"
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  );
};

export default PsikiaterForm;
