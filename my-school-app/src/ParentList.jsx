import React from 'react';
import { MessageCircle, Users, FileSpreadsheet } from 'lucide-react';
import axios from 'axios';

export default function ParentList({ students = [] }) {


const sendWhatsApp = async (phone, name) => {
  try {
    // Create axios instance with base URL
  
    // Remove any spaces or special characters from phone number
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    
    const response = await axios.post('http://localhost:8080/api/users/sendMessage', {
      phone: cleanPhone,
      name: name,
      marks: {
        "Mathematics": 85,
        "Science": 92,
        "English": 78,
        "Social Studies": 88,
        "Hindi": 90
      }
    });

    console.log('Message sent successfully:', response.data);
    alert('WhatsApp message sent successfully!');
    
  } catch (error) {
    console.error('Error sending WhatsApp message:', error);
    alert('Failed to send WhatsApp message. Please try again.');
  }
};

  const calculateAverage = (student) => {
    const total = student.english + student.math + student.science + student.sst;
    return (total / 4).toFixed(1);
  };

  if (students.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-white to-slate-50 rounded-xl shadow-lg border border-slate-200 p-12">
          <div className="text-center">
            <FileSpreadsheet className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No Students Found</h3>
            <p className="text-slate-600 mb-4">
              Upload an Excel file to import student data and contact parents
            </p>
            <p className="text-sm text-slate-500">
              Go to <span className="font-semibold">Upload Excel</span> tab to get started
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gradient-to-br from-white to-slate-50 rounded-xl shadow-lg border border-slate-200">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-slate-700 to-slate-800 rounded-t-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Users className="w-6 h-6 text-white" />
              <div>
                <h2 className="text-xl font-bold text-white">Parent Directory</h2>
                <p className="text-sm text-slate-300">Manage all parent contacts</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
              <Users className="w-5 h-5 text-white" />
              <span className="font-semibold text-white">{students.length} Parents</span>
            </div>
          </div>
        </div>

        {/* Student List */}
        <div className="p-6">
          <div className="space-y-3">
            {students.map((student, index) => {
              const colors = [
                'from-blue-50 to-blue-100/50 border-blue-200',
                'from-purple-50 to-purple-100/50 border-purple-200',
                'from-emerald-50 to-emerald-100/50 border-emerald-200',
                'from-orange-50 to-orange-100/50 border-orange-200',
                'from-pink-50 to-pink-100/50 border-pink-200',
                'from-indigo-50 to-indigo-100/50 border-indigo-200'
              ];
              const avatarColors = [
                'bg-gradient-to-br from-blue-600 to-blue-700',
                'bg-gradient-to-br from-purple-600 to-purple-700',
                'bg-gradient-to-br from-emerald-600 to-emerald-700',
                'bg-gradient-to-br from-orange-600 to-orange-700',
                'bg-gradient-to-br from-pink-600 to-pink-700',
                'bg-gradient-to-br from-indigo-600 to-indigo-700'
              ];
              
              const colorIndex = index % colors.length;
              
              return (
                <div
                  key={student.id}
                  className={`bg-gradient-to-br ${colors[colorIndex]} border rounded-lg p-4 hover:shadow-xl transition-all duration-300 hover:scale-[1.01]`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 flex-1">
                      {/* Avatar & Info */}
                      <div className={`${avatarColors[colorIndex]} text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg flex-shrink-0`}>
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2 mb-1">
                          <h3 className="text-base font-bold text-slate-900 truncate">{student.name}</h3>
                          <span className="text-sm text-slate-700 whitespace-nowrap">
                            Avg: <span className="font-bold text-slate-900">{calculateAverage(student)}%</span>
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-xs text-slate-700 mb-1">
                          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          <span className="font-semibold">+91 {student.phone}</span>
                        </div>

                        <div className="flex items-center flex-wrap gap-2 text-xs">
                          <span className="bg-white/60 px-2 py-0.5 rounded">Eng: <strong>{student.english}</strong></span>
                          <span className="bg-white/60 px-2 py-0.5 rounded">Math: <strong>{student.math}</strong></span>
                          <span className="bg-white/60 px-2 py-0.5 rounded">Sci: <strong>{student.science}</strong></span>
                          <span className="bg-white/60 px-2 py-0.5 rounded">SST: <strong>{student.sst}</strong></span>
                        </div>
                      </div>
                    </div>

                    {/* WhatsApp Button */}
                    <button
                      onClick={() => sendWhatsApp(student.phone, student.name)}
                      className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-4 py-2.5 rounded-lg transition-all duration-300 font-semibold shadow-lg hover:shadow-xl hover:scale-105 flex-shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span className="hidden sm:inline">Send WhatsApp</span>
                      <span className="sm:hidden">Send</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}