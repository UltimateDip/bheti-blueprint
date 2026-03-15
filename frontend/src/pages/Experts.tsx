import { useState, useEffect } from 'react';
import { UserCircle, Star, Briefcase, Search, Filter, Loader2 } from 'lucide-react';
import api from '../services/api';

const Experts = () => {
  const [experts, setExperts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('All');

  const roles = ['All', 'Structural Engineer', 'Architect', 'Construction Consultant', 'Interior Designer', 'Contractor'];

  useEffect(() => {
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
    fetchExperts();
  }, []);

  const filteredExperts = experts.filter(exp => {
    const matchesSearch = exp.name.toLowerCase().includes(searchQuery.toLowerCase()) || (exp.specialization && exp.specialization.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesRole = selectedRole === 'All' || exp.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-4xl font-extrabold text-blueprint mb-4">Connect With Trusted Experts</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Get guidance from experienced professionals before making important construction decisions.
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-1/2">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
             </div>
             <input
                type="text"
                placeholder="Search experts by name or specialization..."
                className="pl-10 w-full border border-gray-300 rounded-lg py-3 focus:ring-2 focus:ring-blueprint focus:border-blueprint transition"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
             />
          </div>
          
          <div className="flex items-center w-full md:w-auto overflow-x-auto pb-2 md:pb-0 gap-2 hide-scrollbar">
             <Filter className="h-5 w-5 text-gray-400 mr-2 flex-shrink-0" />
             {roles.map(role => (
               <button 
                 key={role}
                 onClick={() => setSelectedRole(role)}
                 className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition ${selectedRole === role ? 'bg-foundation text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
               >
                 {role}
               </button>
             ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 font-medium text-gray-500">
           Showing {filteredExperts.length} {filteredExperts.length === 1 ? 'expert' : 'experts'}
        </div>

        {loading ? (
           <div className="flex justify-center items-center py-20">
              <Loader2 className="h-10 w-10 text-blueprint animate-spin" />
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredExperts.length > 0 ? filteredExperts.map((exp) => (
              <div key={exp.id} className="bg-white rounded-xl shadow-md border border-gray-100 p-6 flex flex-col h-full transform hover:-translate-y-1 transition duration-300">
                <div className="flex items-center mb-4">
                  <div className="h-16 w-16 bg-gradient-to-tr from-foundation to-orange-400 rounded-full flex items-center justify-center text-white mr-4 shadow-inner">
                    <UserCircle className="h-10 w-10" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{exp.name}</h3>
                    <p className="text-sm font-medium text-foundation">{exp.role}</p>
                  </div>
                </div>
                
                <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                  <span className="flex items-center"><Briefcase className="h-4 w-4 mr-1 text-gray-400"/> {exp.experienceYears} Years Exp.</span>
                  <span className="flex items-center text-yellow-500 font-semibold"><Star className="h-4 w-4 mr-1 fill-current"/> {exp.rating}/5.0</span>
                </div>
                
                <div className="mb-4 flex-grow">
                  <p className="text-sm font-semibold text-gray-700 mb-1">Specialization:</p>
                  <p className="text-sm text-gray-600 break-words">{exp.specialization}</p>
                </div>
                
                <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-700 italic border-l-4 border-blueprint">
                  "{exp.description}"
                </div>
                
                <button className="mt-6 w-full bg-blueprint bg-opacity-10 text-blueprint font-bold py-2 rounded-lg hover:bg-blueprint hover:text-white transition duration-200">
                  Book Consultation
                </button>
              </div>
            )) : (
              <div className="col-span-full py-12 text-center text-gray-500">
                <p className="text-xl font-semibold mb-2">No experts found</p>
                <p>Try adjusting your search query or role filter.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Experts;
