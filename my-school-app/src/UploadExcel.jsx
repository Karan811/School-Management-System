import React, { useState } from 'react';
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle } from 'lucide-react';
import * as XLSX from 'xlsx';

export default function UploadExcel({ onUploadSuccess }) {
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [uploadedCount, setUploadedCount] = useState(0);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    setUploadStatus(null);
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        // Transform the data to match our needs
        const transformedData = jsonData.map((row, index) => ({
          id: index + 1,
          name: row['Student Name'] || '',
          phone: String(row['Phone Number'] || '').trim(),
          english: row['English'] || 0,
          math: row['Math'] || 0,
          science: row['Science'] || 0,
          sst: row['SST'] || 0,
          addedDate: new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
          })
        }));

        setUploadedCount(transformedData.length);
        setUploadStatus('success');
        setUploading(false);
        
        // Pass the data to parent component
        if (onUploadSuccess) {
          onUploadSuccess(transformedData);
        }
      } catch (error) {
        console.error('Error reading file:', error);
        setUploadStatus('error');
        setUploading(false);
      }
    };

    reader.onerror = () => {
      setUploadStatus('error');
      setUploading(false);
    };

    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
      <div className="flex items-center space-x-3 mb-4">
        <FileSpreadsheet className="w-6 h-6 text-slate-700" />
        <h2 className="text-xl font-bold text-slate-900">Upload Student Data</h2>
      </div>
      
      <p className="text-slate-600 mb-6">
        Upload an Excel file with student information. The file should contain columns for: 
        <span className="font-semibold"> Student Name, Phone Number, English, Math, Science, and SST</span>.
      </p>

      {/* Upload Area */}
      <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <Upload className="w-12 h-12 text-slate-400 mb-4" />
          <p className="mb-2 text-sm text-slate-600">
            <span className="font-semibold">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-slate-500">Excel files (.xlsx, .xls)</p>
        </div>
        <input
          type="file"
          className="hidden"
          accept=".xlsx,.xls"
          onChange={handleFileUpload}
          disabled={uploading}
        />
      </label>

      {/* Upload Status */}
      {uploading && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="inline-block animate-spin rounded-full h-5 w-5 border-b-2 border-blue-700"></div>
            <p className="text-blue-800 font-medium">Processing Excel file...</p>
          </div>
        </div>
      )}

      {uploadStatus === 'success' && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <p className="text-green-800 font-medium">
                ✓ Successfully uploaded {uploadedCount} students
              </p>
              <p className="text-green-600 text-sm mt-1">
                Go to <span className="font-semibold">Parent List</span> to view and contact parents via WhatsApp
              </p>
            </div>
          </div>
        </div>
      )}

      {uploadStatus === 'error' && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
            <div>
              <p className="text-red-800 font-medium">Error uploading file</p>
              <p className="text-red-600 text-sm mt-1">
                Please make sure the Excel file has the correct format with columns: Student Name, Phone Number, English, Math, Science, SST
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="mt-8 p-6 bg-slate-50 rounded-lg border border-slate-200">
        <h3 className="font-semibold text-slate-900 mb-3">Excel File Format:</h3>
        <div className="space-y-2 text-sm text-slate-600">
          <p>• <span className="font-medium">Column A:</span> Student Name</p>
          <p>• <span className="font-medium">Column B:</span> Phone Number (10 digits)</p>
          <p>• <span className="font-medium">Column C:</span> English (marks)</p>
          <p>• <span className="font-medium">Column D:</span> Math (marks)</p>
          <p>• <span className="font-medium">Column E:</span> Science (marks)</p>
          <p>• <span className="font-medium">Column F:</span> SST (marks)</p>
        </div>
      </div>
    </div>
  );
}