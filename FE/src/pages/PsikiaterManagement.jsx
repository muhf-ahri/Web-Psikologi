import React, { useState } from 'react';
import PsikiaterList from '../components/PsikiaterList';
import PsikiaterForm from '../components/PsikiaterForm';

const PsikiaterManagement = () => {
  const [editingPsikiater, setEditingPsikiater] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [refresh, setRefresh] = useState(0);

  const handleEdit = (psikiater) => {
    setEditingPsikiater(psikiater);
    setShowForm(true);
  };

  const handleSave = () => {
    setEditingPsikiater(null);
    setShowForm(false);
    setRefresh(prev => prev + 1);
  };

  const handleCancel = () => {
    setEditingPsikiater(null);
    setShowForm(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">
            {showForm ? 'Form Psikiater' : 'Management Data Psikiater'}
          </h2>
          <p className="text-gray-600 mt-1">
            Kelola data psikiater profesional
          </p>
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-200 flex items-center"
          >
            <span className="mr-2">+</span> Tambah Psikiater
          </button>
        )}
      </div>

      <div className="grid gap-8">
        {showForm ? (
          <PsikiaterForm
            editingPsikiater={editingPsikiater}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        ) : (
          <PsikiaterList
            onEdit={handleEdit}
            refresh={refresh}
          />
        )}
      </div>
    </div>
  );
};

export default PsikiaterManagement;