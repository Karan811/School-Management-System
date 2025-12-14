import React, { useState } from 'react';
import { Users, Plus, Upload } from 'lucide-react';
import AddParent from './AddParent';
import ParentList from './ParentList';
import UploadExcel from './UploadExcel';

function App() {
  const [currentPage, setCurrentPage] = useState('list');
  const [students, setStudents] = useState([]);

  const handleUploadSuccess = (uploadedStudents) => {
    setStudents(uploadedStudents);
    // Optionally switch to list view after upload
    setTimeout(() => setCurrentPage('list'), 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo & Title */}
            <div className="flex items-center space-x-3">
              <div className="bg-slate-700 p-2.5 rounded-lg shadow-sm">
                <Users className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  My School App
                </h1>
                <p className="text-xs text-slate-600">Parent Management System</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex space-x-2">
              <button
                onClick={() => setCurrentPage('list')}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 flex items-center space-x-2 ${
                  currentPage === 'list'
                    ? 'bg-slate-700 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Parent List</span>
              </button>
              <button
                onClick={() => setCurrentPage('add')}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 flex items-center space-x-2 ${
                  currentPage === 'add'
                    ? 'bg-slate-700 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Plus className="w-4 h-4" />
                <span>Add Parent</span>
              </button>
              <button
                onClick={() => setCurrentPage('upload')}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 flex items-center space-x-2 ${
                  currentPage === 'upload'
                    ? 'bg-slate-700 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Upload className="w-4 h-4" />
                <span>Upload Excel</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentPage === 'add' && (
          <AddParent onSuccess={() => setCurrentPage('list')} />
        )}
        {currentPage === 'list' && (
          <ParentList students={students} />
        )}
        {currentPage === 'upload' && (
          <UploadExcel onUploadSuccess={handleUploadSuccess} />
        )}
      </main>
    </div>
  );
}

export default App;