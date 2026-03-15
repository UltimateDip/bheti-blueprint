import { useState, useEffect } from 'react';
import { FileText, ChevronRight, Search, Loader2 } from 'lucide-react';
import api from '../services/api';

const Articles = () => {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    content: ''
  });

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        const res = await api.get('/articles');
        setArticles(res.data);
      } catch (err) {
        console.error('Failed to load articles', err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmissionStatus('submitting');
      await api.post('/articles/submit', formData);
      setSubmissionStatus('success');
      setFormData({ title: '', author: '', content: '' });
      setTimeout(() => {
        setSubmissionStatus('idle');
        setShowSubmitForm(false);
      }, 3000);
    } catch (err) {
      console.error('Failed to submit article', err);
      setSubmissionStatus('error');
    }
  };

  const filteredArticles = articles.filter(art => 
    art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (art.content && art.content.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 text-center md:text-left">
          <div>
            <h1 className="text-4xl font-extrabold text-blueprint mb-4">Construction Blogs & Guides</h1>
            <p className="text-xl text-gray-600">
              Read in-depth blogs to make informed decisions for your project.
            </p>
          </div>
          <button 
            onClick={() => setShowSubmitForm(!showSubmitForm)}
            className="mt-6 md:mt-0 bg-foundation hover:bg-orange-600 text-white px-6 py-3 rounded-full font-bold shadow-md transition duration-200 transform hover:-translate-y-1"
          >
            {showSubmitForm ? 'Hide Form' : 'Write for Us'}
          </button>
        </div>

        {/* Submission Form */}
        {showSubmitForm && (
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 mb-10 overflow-hidden relative">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Submit Your Construction Story</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Article Title</label>
                  <input 
                    type="text" 
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g. Tips for Building Your First Home"
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blueprint focus:border-blueprint outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Author Name</label>
                  <input 
                    type="text" 
                    name="author"
                    required
                    value={formData.author}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blueprint focus:border-blueprint outline-none transition"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Article Content</label>
                <textarea 
                  name="content"
                  required
                  rows={8}
                  value={formData.content}
                  onChange={handleInputChange}
                  placeholder="Share your insights, tips, or experiences here..."
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blueprint focus:border-blueprint outline-none transition"
                ></textarea>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500 italic">Articles will be reviewed by our team before going live.</p>
                <button 
                  disabled={submissionStatus === 'submitting' || submissionStatus === 'success'}
                  className={`px-8 py-3 rounded-xl font-bold shadow-lg transition duration-200 flex items-center ${
                    submissionStatus === 'success' ? 'bg-green-500 text-white' : 'bg-blueprint hover:bg-blue-800 text-white'
                  }`}
                >
                  {submissionStatus === 'submitting' ? (
                    <><Loader2 className="animate-spin h-5 w-5 mr-2" /> Submitting...</>
                  ) : submissionStatus === 'success' ? (
                    'Submitted Successfully!'
                  ) : (
                    'Submit Article'
                  )}
                </button>
              </div>
              {submissionStatus === 'error' && (
                <p className="text-red-500 text-sm font-bold mt-2 text-center">Failed to submit. Please try again later.</p>
              )}
            </form>
          </div>
        )}

        {/* Search Section */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-10 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative w-full">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
             </div>
             <input
                type="text"
                placeholder="Search articles by keywords..."
                className="pl-10 w-full border border-gray-300 rounded-lg py-3 focus:ring-2 focus:ring-blueprint focus:border-blueprint transition"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
             />
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 font-medium text-gray-500">
           Showing {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
        </div>

        {loading ? (
           <div className="flex justify-center items-center py-20">
              <Loader2 className="h-10 w-10 text-blueprint animate-spin" />
           </div>
        ) : (
          <div className="space-y-6">
            {filteredArticles.length > 0 ? filteredArticles.map((art) => (
              <div key={art.id} className="bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-200 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center sm:items-start transition duration-200 cursor-pointer group">
                <div className="h-16 w-16 bg-blue-50 text-blueprint rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-blueprint group-hover:text-white transition duration-200">
                  <FileText className="h-8 w-8" />
                </div>
                <div className="flex-grow text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start space-x-4 mb-2">
                    <span className="text-xs font-medium text-gray-400">{art.publishedAt ? new Date(art.publishedAt).toLocaleDateString() : 'Recent'}</span>
                    <span className="text-xs font-semibold text-blueprint">By {art.author || 'Editorial Team'}</span>
                    <span className="text-xs font-medium text-foundation bg-orange-50 px-2 py-1 rounded-full">{Math.ceil(art.content?.length / 500) || 5} min read</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 truncate group-hover:text-blueprint transition duration-200">{art.title}</h3>
                  <p className="text-gray-600 line-clamp-2">{art.content?.substring(0, 150)}...</p>
                </div>
                <div className="hidden sm:flex self-center">
                  <ChevronRight className="h-6 w-6 text-gray-300 group-hover:text-foundation transition duration-200" />
                </div>
              </div>
            )) : (
              <div className="py-12 text-center text-gray-500 bg-white rounded-xl border border-gray-200">
                <p className="text-xl font-semibold mb-2">No articles found</p>
                <p>Try adjusting your search keywords.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Articles;
