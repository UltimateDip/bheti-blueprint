import { CheckCircle, Clock, XCircle, RefreshCw, Loader2, Search, Filter } from 'lucide-react';
import { useState, useEffect } from 'react';
import api from '../../services/api';

interface Consultation {
  id: number;
  name: string;
  email: string;
  projectLocation: string;
  projectType: string;
  budgetRange: string;
  message: string;
  status: 'PENDING' | 'REVIEWED' | 'COMPLETED';
  createdAt: string;
}

const ManageConsultations = () => {
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const fetchConsultations = async () => {
    try {
      setLoading(true);
      const response = await api.get('/consultations');
      setConsultations(response.data);
      setError('');
    } catch (err: any) {
      console.error('Error fetching consultations:', err);
      setError('Failed to load consultations. Make sure you are authenticated as an Admin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConsultations();
  }, []);

  const filteredConsultations = consultations.filter(req => {
    const matchesSearch = req.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          req.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          req.projectType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'All' || req.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const toggleStatus = async (id: number, currentStatus: string) => {
    const newStatus = currentStatus === 'PENDING' ? 'COMPLETED' : 'PENDING';
    try {
      await api.put(`/consultations/${id}/status?status=${newStatus}`);
      setConsultations(consultations.map(c => 
        c.id === id ? { ...c, status: newStatus as any } : c
      ));
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update consultation status.');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Consultation Requests</h1>
        <button 
          onClick={fetchConsultations}
          className="flex items-center space-x-2 bg-white border border-gray-300 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin text-blueprint' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-1/2">
           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
           </div>
           <input
              type="text"
              placeholder="Search by name, email or project type..."
              className="pl-10 w-full border border-gray-300 rounded-lg py-2 focus:ring-2 focus:ring-blueprint focus:border-blueprint transition outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
           />
        </div>
        
        <div className="flex items-center w-full md:w-auto gap-2">
           <Filter className="h-5 w-5 text-gray-400 mr-2 flex-shrink-0" />
           <select 
             value={selectedStatus}
             onChange={(e) => setSelectedStatus(e.target.value)}
             className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blueprint focus:border-blueprint block w-full p-2.5 outline-none"
           >
             <option value="All">All Statuses</option>
             <option value="PENDING">Pending</option>
             <option value="REVIEWED">Reviewed</option>
             <option value="COMPLETED">Completed</option>
           </select>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex items-start">
           <XCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
           <p>{error}</p>
        </div>
      )}

      {loading && !consultations.length ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="h-8 w-8 text-blueprint animate-spin" />
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Requested</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredConsultations.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                      No consultation requests found.
                    </td>
                  </tr>
                ) : (
                  filteredConsultations.map((req) => (
                    <tr key={req.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-bold text-gray-900">{req.name}</div>
                        <div className="text-sm text-gray-500">{req.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {req.projectType}
                        <div className="text-xs text-gray-400 mt-0.5">{req.projectLocation}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(req.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {req.status === 'PENDING' ? (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                            Pending
                          </span>
                        ) : req.status === 'REVIEWED' ? (
                           <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                            Reviewed
                          </span>
                        ) : (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            Completed
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button 
                          onClick={() => toggleStatus(req.id, req.status)}
                          className="text-gray-600 hover:text-blueprint transition flex items-center justify-end w-full"
                          title="Toggle Status (Pending/Completed)"
                        >
                          {req.status === 'PENDING' ? (
                             <CheckCircle className="h-5 w-5 text-green-500 hover:text-green-700" />
                          ) : (
                             <Clock className="h-5 w-5 text-yellow-500 hover:text-yellow-700" />
                          )}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageConsultations;
