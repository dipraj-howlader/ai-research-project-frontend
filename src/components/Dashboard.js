import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { paperService } from '../services/api';

function Dashboard({ user, onLogout }) {
  const [papers, setPapers] = useState([]);
  const [selectedPaper, setSelectedPaper] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    loadPapers();
  }, []);

  const loadPapers = async () => {
    try {
      const response = await paperService.getAll();
      setPapers(response.data);
    } catch (error) {
      console.error('Error loading papers:', error);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setUploadError('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      await paperService.upload(formData);
      await loadPapers();
      alert('✅ Paper uploaded and analyzed successfully!');
      e.target.value = ''; // Reset input
    } catch (error) {
      setUploadError(error.response?.data?.error || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleViewPaper = async (paperId) => {
    try {
      const response = await paperService.getOne(paperId);
      setSelectedPaper(response.data);
    } catch (error) {
      console.error('Error loading paper:', error);
    }
  };

  const handleDeletePaper = async (paperId) => {
    if (!window.confirm('Are you sure you want to delete this paper?')) return;

    try {
      await paperService.delete(paperId);
      await loadPapers();
      if (selectedPaper?.id === paperId) {
        setSelectedPaper(null);
      }
      alert('🗑️ Paper deleted successfully');
    } catch (error) {
      console.error('Error deleting paper:', error);
    }
  };

  const paperLimit = user.is_premium ? '∞' : `${papers.length}/3`;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">📚 Research Platform</h1>
            <p className="text-sm text-gray-600">Welcome, {user.name}!</p>
          </div>
          <div className="flex items-center gap-4">
            {!user.is_premium && (
              <Link
                to="/pricing"
                className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-lg hover:from-yellow-500 hover:to-orange-600 font-semibold transition"
              >
                ⭐ Upgrade to Premium
              </Link>
            )}
            {user.is_premium && (
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-lg font-semibold">
                ⭐ Premium Member
              </span>
            )}
            <button
              onClick={onLogout}
              className="text-gray-600 hover:text-gray-800 font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar - Upload & List */}
          <div className="lg:col-span-1 space-y-6">
            {/* Upload Card */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">📤 Upload Paper</h2>
              <div className="text-sm text-gray-600 mb-4">
                Papers: <span className="font-semibold text-blue-600">{paperLimit}</span>
              </div>

              {uploadError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded mb-4 text-sm">
                  {uploadError}
                </div>
              )}

              <label className="block">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">
                  {uploading ? (
                    <>
                      <div className="text-4xl mb-2">⏳</div>
                      <p className="text-sm text-blue-600 font-medium">
                        Analyzing... (30-60 sec)
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="text-4xl mb-2">📄</div>
                      <p className="text-sm text-gray-600 font-medium">
                        Click to upload PDF
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Research papers only
                      </p>
                    </>
                  )}
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileUpload}
                    disabled={uploading}
                    className="hidden"
                  />
                </div>
              </label>
            </div>

            {/* Papers List */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">📋 Your Papers</h2>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {papers.length === 0 ? (
                  <div className="text-center py-8 text-gray-400">
                    <div className="text-4xl mb-2">📭</div>
                    <p className="text-sm">No papers yet</p>
                    <p className="text-xs mt-1">Upload your first paper!</p>
                  </div>
                ) : (
                  papers.map((paper) => (
                    <div
                      key={paper.id}
                      className={`p-3 rounded-lg border cursor-pointer transition ${
                        selectedPaper?.id === paper.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                      }`}
                      onClick={() => handleViewPaper(paper.id)}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm text-gray-800 truncate">
                            {paper.title}
                          </h3>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(paper.uploaded_at).toLocaleDateString()}
                          </p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeletePaper(paper.id);
                          }}
                          className="text-red-500 hover:text-red-700 ml-2"
                          title="Delete paper"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right Panel - Analysis */}
          <div className="lg:col-span-2">
            {selectedPaper ? (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">
                  {selectedPaper.title}
                </h2>

                <div className="space-y-6">
                  <Section 
                    title="📋 Summary" 
                    content={selectedPaper.summary}
                    icon="📋"
                  />
                  
                  <Section 
                    title="🔍 Key Findings" 
                    content={selectedPaper.key_findings}
                    icon="🔍"
                  />
                  
                  <Section 
                    title="🔬 Methodology" 
                    content={selectedPaper.methodology}
                    icon="🔬"
                  />
                  
                  <Section 
                    title="🎯 Research Gaps" 
                    content={selectedPaper.research_gaps}
                    icon="🎯"
                    highlight
                  />
                  
                  <Section 
                    title="🚀 Future Work" 
                    content={selectedPaper.future_work}
                    icon="🚀"
                    highlight
                  />
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No Paper Selected
                </h3>
                <p className="text-gray-500">
                  Upload a paper or select one from the list to see AI analysis
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, content, icon, highlight }) {
  return (
    <div className={`rounded-lg p-5 ${
      highlight 
        ? 'bg-yellow-50 border-2 border-yellow-300' 
        : 'bg-gray-50 border border-gray-200'
    }`}>
      <h3 className="font-bold text-lg mb-3 text-gray-800 flex items-center gap-2">
        <span>{icon}</span>
        {title}
      </h3>
      <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
        {content || 'No data available'}
      </p>
    </div>
  );
}

export default Dashboard;