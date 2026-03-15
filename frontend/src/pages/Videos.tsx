import { useState, useEffect } from 'react';
import { PlayCircle, Search, Filter, Loader2 } from 'lucide-react';
import api from '../services/api';

const Videos = () => {
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Budget Planning', 'Construction Tips', 'Material Selection', 'Foundation & Structure', 'Interior & Finishing'];

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const res = await api.get('/videos');
        setVideos(res.data);
      } catch (err) {
        console.error('Failed to load videos', err);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, []);

  const filteredVideos = videos.filter(vid => {
    const matchesSearch = vid.title.toLowerCase().includes(searchQuery.toLowerCase()) || vid.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || vid.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-4xl font-extrabold text-blueprint mb-4">Construction Knowledge Library</h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Learn everything about building houses — from foundation to finishing — through short and practical videos.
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
                placeholder="Search videos by title or topic..."
                className="pl-10 w-full border border-gray-300 rounded-lg py-3 focus:ring-2 focus:ring-blueprint focus:border-blueprint transition"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
             />
          </div>
          
          <div className="flex items-center w-full md:w-auto overflow-x-auto pb-2 md:pb-0 gap-2 hide-scrollbar">
             <Filter className="h-5 w-5 text-gray-400 mr-2 flex-shrink-0" />
             {categories.map(cat => (
               <button 
                 key={cat}
                 onClick={() => setSelectedCategory(cat)}
                 className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition ${selectedCategory === cat ? 'bg-foundation text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
               >
                 {cat}
               </button>
             ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 font-medium text-gray-500">
           Showing {filteredVideos.length} {filteredVideos.length === 1 ? 'video' : 'videos'}
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
             <Loader2 className="h-10 w-10 text-blueprint animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVideos.length > 0 ? filteredVideos.map((vid) => (
              <div key={vid.id} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden transform hover:-translate-y-2 transition duration-300">
                <a href={vid.url} target="_blank" rel="noreferrer" className="aspect-video bg-gray-200 relative flex items-center justify-center group cursor-pointer block">
                  <PlayCircle className="absolute text-foundation h-16 w-16 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition duration-300 z-10" />
                  <div className="absolute inset-0 bg-blueprint opacity-10 group-hover:opacity-20 transition duration-300"></div>
                  {/* Thumbnail placeholder */}
                  <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center p-6">
                    <span className="text-gray-400 font-bold text-center">{vid.title}</span>
                  </div>
                </a>
                <div className="p-6">
                  <span className="text-xs font-semibold tracking-wide uppercase text-foundation mb-2 block">{vid.category}</span>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">{vid.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{vid.description}</p>
                  <a href={vid.url} target="_blank" rel="noreferrer" className="text-blueprint font-semibold hover:text-orange-600 transition flex items-center">
                    Watch Video <PlayCircle className="ml-1 h-4 w-4" />
                  </a>
                </div>
              </div>
            )) : (
              <div className="col-span-full py-12 text-center text-gray-500">
                <p className="text-xl font-semibold mb-2">No videos found</p>
                <p>Try adjusting your search query or exact category filter.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Videos;
