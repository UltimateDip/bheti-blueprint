import { Plus, Trash2, X, Loader2, Search, Filter } from 'lucide-react';
import { useState, useEffect } from 'react';
import api from '../../services/api';

interface Video {
  id: number;
  title: string;
  description: string;
  category: string;
  url: string;
}

const ManageVideos = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [url, setUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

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

  useEffect(() => {
    fetchVideos();
  }, []);

  const categories = ['All', ...Array.from(new Set(videos.map(v => v.category)))];

  const filteredVideos = videos.filter(vid => {
    const matchesSearch = vid.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          vid.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || vid.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await api.post('/videos', { title, description, category, url });
      setVideos([...videos, res.data]);
      setShowForm(false);
      // Reset form
      setTitle(''); setDescription(''); setCategory(''); setUrl('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add video. Ensure you are logged in as Admin.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this video?')) return;
    try {
      await api.delete(`/videos/${id}`);
      setVideos(videos.filter(v => v.id !== id));
    } catch (err) {
      alert('Failed to delete video. Make sure you are an Admin.');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manage Videos</h1>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-blueprint text-white px-4 py-2 rounded-lg font-medium flex items-center hover:bg-blue-800 transition"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Video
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
              placeholder="Search videos..."
              className="pl-10 w-full border border-gray-300 rounded-lg py-2 focus:ring-2 focus:ring-blueprint focus:border-blueprint transition outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
           />
        </div>
        
        <div className="flex items-center w-full md:w-auto gap-2">
           <Filter className="h-5 w-5 text-gray-400 mr-2 flex-shrink-0" />
           <select 
             value={selectedCategory}
             onChange={(e) => setSelectedCategory(e.target.value)}
             className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blueprint focus:border-blueprint block w-full p-2.5 outline-none"
           >
             {categories.map(cat => (
               <option key={cat} value={cat}>{cat}</option>
             ))}
           </select>
        </div>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Add New Video</h2>
            <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-gray-700">
              <X className="h-5 w-5" />
            </button>
          </div>
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          <form onSubmit={handleAddVideo} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input required type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blueprint focus:border-blueprint outline-none" placeholder="Video Title" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <input required type="text" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blueprint focus:border-blueprint outline-none" placeholder="e.g. Foundation, Budgeting" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">YouTube URL</label>
              <input required type="url" value={url} onChange={(e) => setUrl(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blueprint focus:border-blueprint outline-none" placeholder="https://youtube.com/watch?v=..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea required value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blueprint focus:border-blueprint outline-none" placeholder="Brief description of the video..."></textarea>
            </div>
            <div className="flex justify-end">
              <button 
                type="submit" 
                disabled={submitting}
                className="bg-foundation text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700 transition flex items-center"
              >
                {submitting ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : 'Save Video'}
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">URL</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredVideos.length === 0 ? (
                <tr><td colSpan={4} className="px-6 py-8 text-center text-gray-500">No videos found.</td></tr>
              ) : (
                filteredVideos.map((vid) => (
                  <tr key={vid.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{vid.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                       <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-semibold">{vid.category}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 hover:underline">
                      <a href={vid.url} target="_blank" rel="noreferrer">{vid.url.substring(0, 30)}...</a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button onClick={() => handleDelete(vid.id)} className="text-red-600 hover:text-red-900"><Trash2 className="h-4 w-4"/></button>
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

export default ManageVideos;
