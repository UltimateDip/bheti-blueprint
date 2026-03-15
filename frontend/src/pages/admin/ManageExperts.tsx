import { Plus, Trash2, X, Star, Loader2, Search, Filter } from 'lucide-react';
import { useState, useEffect } from 'react';
import api from '../../services/api';

interface Expert {
  id: number;
  name: string;
  role: string;
  experienceYears: number;
  specialization: string;
  description: string;
  rating: number;
}

const ManageExperts = () => {
  const [experts, setExperts] = useState<Expert[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('All');
  
  // Form State
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [experienceYears, setExperienceYears] = useState(1);
  const [specialization, setSpecialization] = useState('');
  const [description, setDescription] = useState('');
  const [rating, setRating] = useState(5.0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchExperts = async () => {
    try {
      setLoading(true);
      const res = await api.get('/experts');
      setExperts(res.data);
    } catch (err) {
      console.error('Failed to load experts', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperts();
  }, []);

  const roles = ['All', ...Array.from(new Set(experts.map(e => e.role)))];

  const filteredExperts = experts.filter(exp => {
    const matchesSearch = exp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          exp.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === 'All' || exp.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const handleAddExpert = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await api.post('/experts', { 
        name, role, experienceYears, specialization, description, rating 
      });
      setExperts([...experts, res.data]);
      setShowForm(false);
      // Reset form
      setName(''); setRole(''); setExperienceYears(1); setSpecialization(''); setDescription(''); setRating(5.0);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add expert. Ensure you are logged in as Admin.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this expert?')) return;
    try {
      await api.delete(`/experts/${id}`);
      setExperts(experts.filter(e => e.id !== id));
    } catch (err) {
      alert('Failed to delete expert. Make sure you are an Admin.');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manage Experts</h1>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-blueprint text-white px-4 py-2 rounded-lg font-medium flex items-center hover:bg-blue-800 transition"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Expert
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
              placeholder="Search experts by name or specialization..."
              className="pl-10 w-full border border-gray-300 rounded-lg py-2 focus:ring-2 focus:ring-blueprint focus:border-blueprint transition outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
           />
        </div>
        
        <div className="flex items-center w-full md:w-auto gap-2">
           <Filter className="h-5 w-5 text-gray-400 mr-2 flex-shrink-0" />
           <select 
             value={selectedRole}
             onChange={(e) => setSelectedRole(e.target.value)}
             className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blueprint focus:border-blueprint block w-full p-2.5 outline-none"
           >
             {roles.map(role => (
               <option key={role} value={role}>{role}</option>
             ))}
           </select>
        </div>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Add New Expert</h2>
            <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-gray-700">
              <X className="h-5 w-5" />
            </button>
          </div>
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          <form onSubmit={handleAddExpert} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input required type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blueprint focus:border-blueprint outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                <input required type="text" value={role} onChange={(e) => setRole(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blueprint focus:border-blueprint outline-none" placeholder="e.g. Structural Engineer" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Experience (Years)</label>
                <input required type="number" min="0" value={experienceYears} onChange={(e) => setExperienceYears(parseInt(e.target.value))} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blueprint focus:border-blueprint outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                <input required type="number" step="0.1" min="0" max="5" value={rating} onChange={(e) => setRating(parseFloat(e.target.value))} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blueprint focus:border-blueprint outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
              <input required type="text" value={specialization} onChange={(e) => setSpecialization(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blueprint focus:border-blueprint outline-none" placeholder="e.g. Foundation Design, Concrete" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea required value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blueprint focus:border-blueprint outline-none" placeholder="Bio..."></textarea>
            </div>
            <div className="flex justify-end">
              <button 
                type="submit" 
                disabled={submitting}
                className="bg-foundation text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700 transition flex items-center"
              >
                {submitting ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : 'Save Expert'}
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center p-12"><Loader2 className="h-8 w-8 animate-spin text-blueprint" /></div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Expert Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Experience</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredExperts.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">No experts found.</td></tr>
              ) : (
                filteredExperts.map((exp) => (
                  <tr key={exp.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">{exp.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{exp.role}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{exp.experienceYears} Years</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                      {exp.rating}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button onClick={() => handleDelete(exp.id)} className="text-red-600 hover:text-red-900"><Trash2 className="h-4 w-4"/></button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageExperts;
