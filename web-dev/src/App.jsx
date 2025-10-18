import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    visaType: '',
    visaNumber: '',
    issueDate: '',
    expiryDate: '',
    issuingAuthority: '',
    purposeOfVisa: '',
    associatedRole: '',
    workLocation: '',
    documents: null,
    confirmAccuracy: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleSaveDraft = () => {
    console.log('Draft saved:', formData);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-2 shadow-md">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">InsightPro</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Dashboard</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Companies</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Reports</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Analytics</a>
          </nav>
          <div className="flex items-center space-x-4">
            <button className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <div className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded-lg transition-colors">
              <img src="https://ui-avatars.com/api/?name=John+Doe&background=3b82f6&color=fff" alt="John Doe" className="w-8 h-8 rounded-full ring-2 ring-blue-100" />
              <span className="text-sm font-semibold text-gray-800">John Doe</span>
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center text-sm text-gray-500">
            <a href="#" className="hover:text-blue-600 transition-colors">Home</a>
            <svg className="w-4 h-4 mx-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <a href="#" className="hover:text-blue-600 transition-colors">Companies</a>
            <svg className="w-4 h-4 mx-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <a href="#" className="hover:text-blue-600 transition-colors">RVEE Consulting Pvt. Ltd.</a>
            <svg className="w-4 h-4 mx-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-900 font-medium">Visa Form</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Company Visa Form</h1>
          <p className="mt-2 text-base text-gray-600">Complete visa information for company personnel</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Company Information */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200 shadow-sm sticky top-8">
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-300">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                  </svg>
                </div>
                <h2 className="text-lg font-bold text-gray-900">Company Information</h2>
              </div>
              
              <div className="space-y-5">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Company Name</label>
                  <p className="text-sm font-semibold text-gray-900">RVEE Consulting Pvt. Ltd.</p>
                </div>
                
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">CIN</label>
                  <p className="text-sm font-medium text-gray-800 font-mono">U74999DL2018PTC334567</p>
                </div>
                
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">ROC Code</label>
                  <p className="text-sm font-medium text-gray-800">RoC-Delhi</p>
                </div>
                
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Registered Address</label>
                  <p className="text-sm font-medium text-gray-800 leading-relaxed">Block A, Sector 62, Noida, Uttar Pradesh - 201301</p>
                </div>
                
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Company Status</label>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 border border-green-200">
                    Active
                  </span>
                </div>
                
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Industry Classification</label>
                  <p className="text-sm font-medium text-gray-800 leading-relaxed">Professional, Scientific & Technical Activities</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
              {/* Basic Visa Details */}
              <div className="p-8 border-b border-gray-200 bg-white">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Basic Visa Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                      Visa Type
                    </label>
                    <select 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 shadow-sm transition-all hover:border-gray-400"
                      value={formData.visaType}
                      onChange={(e) => setFormData({...formData, visaType: e.target.value})}
                    >
                      <option value="">Select Visa Type</option>
                      <option value="work">Work Visa</option>
                      <option value="business">Business Visa</option>
                      <option value="tourist">Tourist Visa</option>
                      <option value="student">Student Visa</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                      Visa Number
                    </label>
                    <input 
                      type="text"
                      placeholder="Enter visa number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm transition-all hover:border-gray-400"
                      value={formData.visaNumber}
                      onChange={(e) => setFormData({...formData, visaNumber: e.target.value})}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                      Issue Date
                    </label>
                    <input 
                      type="date"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm transition-all hover:border-gray-400"
                      value={formData.issueDate}
                      onChange={(e) => setFormData({...formData, issueDate: e.target.value})}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                      Expiry Date
                    </label>
                    <input 
                      type="date"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm transition-all hover:border-gray-400"
                      value={formData.expiryDate}
                      onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="mt-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                    Issuing Authority
                  </label>
                  <input 
                    type="text"
                    placeholder="Enter issuing authority"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm transition-all hover:border-gray-400"
                    value={formData.issuingAuthority}
                    onChange={(e) => setFormData({...formData, issuingAuthority: e.target.value})}
                  />
                </div>
              </div>

              {/* Purpose & Association */}
              <div className="p-8 border-b border-gray-200 bg-gray-50">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Purpose & Association</h3>
                
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                    Purpose of Visa
                  </label>
                  <textarea 
                    placeholder="Describe the purpose of the visa..."
                    rows="5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none shadow-sm transition-all hover:border-gray-400 bg-white"
                    value={formData.purposeOfVisa}
                    onChange={(e) => setFormData({...formData, purposeOfVisa: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                      Associated Company Role
                    </label>
                    <select 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 shadow-sm transition-all hover:border-gray-400"
                      value={formData.associatedRole}
                      onChange={(e) => setFormData({...formData, associatedRole: e.target.value})}
                    >
                      <option value="">Select Role</option>
                      <option value="director">Director</option>
                      <option value="manager">Manager</option>
                      <option value="employee">Employee</option>
                      <option value="consultant">Consultant</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2.5">
                      Work Location
                    </label>
                    <input 
                      type="text"
                      placeholder="Enter work location"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm transition-all hover:border-gray-400 bg-white"
                      value={formData.workLocation}
                      onChange={(e) => setFormData({...formData, workLocation: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              {/* Document Upload */}
              <div className="p-8 border-b border-gray-200 bg-white">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Document Upload</h3>
                
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center bg-gray-50 hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 cursor-pointer">
                  <div className="flex flex-col items-center justify-center">
                    <div className="bg-blue-100 p-4 rounded-full mb-4">
                      <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </div>
                    <p className="text-base font-semibold text-gray-700 mb-2">
                      Drag and drop files here or click to browse
                    </p>
                    <p className="text-sm text-gray-500 mb-6">
                      Supported formats: PDF, JPG, PNG (Max 10MB)
                    </p>
                    <button 
                      type="button"
                      className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-md hover:shadow-lg transition-all duration-200"
                    >
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                      </svg>
                      Choose Files
                    </button>
                  </div>
                </div>
              </div>

              {/* Confirmation and Submit */}
              <div className="p-8 bg-gray-50">
                <div className="flex items-start mb-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <input 
                    type="checkbox"
                    id="confirm"
                    className="mt-1 h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
                    checked={formData.confirmAccuracy}
                    onChange={(e) => setFormData({...formData, confirmAccuracy: e.target.checked})}
                  />
                  <label htmlFor="confirm" className="ml-3 text-sm text-gray-700 leading-relaxed cursor-pointer">
                    I confirm that all details provided are accurate and complete. I understand that any false information may result in visa rejection or legal consequences.
                  </label>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-lg hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    Submit Form
                  </button>
                  
                  <button 
                    type="button"
                    onClick={handleSaveDraft}
                    className="flex-1 inline-flex items-center justify-center px-8 py-4 bg-white text-gray-700 font-bold border-2 border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                    Save Draft
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
