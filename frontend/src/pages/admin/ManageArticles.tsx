import { Plus, Trash2, X, Loader2, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import api from '../../services/api';

interface Article {
  id: number;
  title: string;
  content: string;
  author?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  publishedAt?: string;
}

const ManageArticles = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  
  // Form State
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const res = await api.get('/articles/all');
      setArticles(res.data);
    } catch (err) {
      console.error('Failed to load articles', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const filteredArticles = articles.filter(art => {
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || art.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await api.post('/articles', { title, author, content });
      setArticles([...articles, res.data]);
      setShowForm(false);
      setTitle(''); setAuthor(''); setContent('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add article. Ensure you are logged in as Admin.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusUpdate = async (id: number, status: 'APPROVED' | 'REJECTED') => {
    try {
      const res = await api.put(`/articles/${id}/status?status=${status}`);
      setArticles(articles.map(a => a.id === id ? res.data : a));
    } catch (err) {
      alert('Failed to update article status.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this article?')) return;
    try {
      await api.delete(`/articles/${id}`);
      setArticles(articles.filter(a => a.id !== id));
    } catch (err) {
      alert('Failed to delete article. Make sure you are an Admin.');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manage Articles</h1>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-blueprint text-white px-4 py-2 rounded-lg font-medium flex items-center hover:bg-blue-800 transition"
        >
          <Plus className="h-5 w-5 mr-2" />
          Write Article
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6 font-medium flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
           </div>
           <input
              type="text"
              placeholder="Search articles..."
              className="pl-10 w-full border border-gray-300 rounded-lg py-2 focus:ring-2 focus:ring-blueprint focus:border-blueprint transition outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
           />
        </div>
        <select 
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blueprint focus:border-blueprint outline-none"
        >
          <option value="ALL">All Status</option>
          <option value="PENDING">Pending Approval</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Write New Article</h2>
            <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-gray-700">
              <X className="h-5 w-5" />
            </button>
          </div>
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          <form onSubmit={handleAddArticle} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Article Title</label>
                <input required type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blueprint focus:border-blueprint outline-none" placeholder="Title" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Author Name</label>
                <input required type="text" value={author} onChange={(e) => setAuthor(e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blueprint focus:border-blueprint outline-none" placeholder="Author" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
              <textarea required value={content} onChange={(e) => setContent(e.target.value)} rows={6} className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blueprint focus:border-blueprint outline-none" placeholder="Write content..."></textarea>
            </div>
            <div className="flex justify-end">
              <button 
                type="submit" 
                disabled={submitting}
                className="bg-foundation text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700 transition flex items-center"
              >
                {submitting ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : 'Publish Article'}
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center p-12"><Loader2 className="h-8 w-8 animate-spin text-blueprint" /></div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Article</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredArticles.length === 0 ? (
                <tr><td colSpan={4} className="px-6 py-8 text-center text-gray-500">No articles found.</td></tr>
              ) : (
                filteredArticles.map((art) => (
                  <tr key={art.id}>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{art.title}</div>
                      <div className="text-xs text-gray-500">By {art.author || 'Editorial'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        art.status === 'APPROVED' ? 'bg-green-100 text-green-800' : 
                        art.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-red-100 text-red-800'
                      }`}>
                        {art.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {art.publishedAt ? new Date(art.publishedAt).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                      {art.status === 'PENDING' && (
                        <>
                          <button 
                            onClick={() => handleStatusUpdate(art.id, 'APPROVED')}
                            className="text-green-600 hover:text-green-900 font-bold"
                          >
                            Approve
                          </button>
                          <button 
                            onClick={() => handleStatusUpdate(art.id, 'REJECTED')}
                            className="text-red-400 hover:text-red-600"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      <button onClick={() => handleDelete(art.id)} className="text-gray-400 hover:text-red-600 ml-4"><Trash2 className="h-4 w-4 inline"/></button>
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

export default ManageArticles;
