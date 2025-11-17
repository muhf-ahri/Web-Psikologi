import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import PsikiaterList from "./components/PsikiaterList";
import PsikiaterForm from "./components/PsikiaterForm";


// Psikiater Management Component
const PsikiaterManagement = () => {
  const [editingPsikiater, setEditingPsikiater] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const { user } = useAuth();

  const handleEdit = (psikiater) => {
    setEditingPsikiater(psikiater);
    setShowForm(true);
  };

  const handleSave = () => {
    setEditingPsikiater(null);
    setShowForm(false);
    setRefresh((prev) => prev + 1);
  };

  const handleCancel = () => {
    setEditingPsikiater(null);
    setShowForm(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-gray-800">
          {showForm ? "Form Psikiater" : "Data Psikiater"}
        </h2>
        {!showForm && user?.role === "admin" && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
          >
            + Tambah Psikiater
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
          <PsikiaterList onEdit={handleEdit} refresh={refresh} />
        )}
      </div>
    </div>
  );
};

// Main Layout Component
const MainLayout = () => {
  const { user, logout } = useAuth();

  return (
    <>
      <Header user={user} logout={logout} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/psikiater" element={<PsikiaterManagement />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-100 flex flex-col">
          <Routes>
            <Route path="/login" element={<LoginForm />} />
            <Route path="/register" element={<RegisterForm />} />
            <Route path="/*" element={<MainLayout />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;