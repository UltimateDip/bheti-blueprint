import { ArrowRight, PlayCircle, BookOpen, Users, CheckCircle2, UserCircle, Briefcase, Star, FileText, Loader2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import api from '../services/api';

const Home = () => {
  const [featuredVideos, setFeaturedVideos] = useState<any[]>([]);
  const [featuredExperts, setFeaturedExperts] = useState<any[]>([]);
  const [latestArticles, setLatestArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showVideoModal, setShowVideoModal] = useState(false);

  useEffect(() => {
    const fetchHomeContent = async () => {
      try {
        setLoading(true);
        const [vRes, eRes, aRes] = await Promise.all([
          api.get('/videos'),
          api.get('/experts'),
          api.get('/articles')
        ]);
        
        // Take top 3 for featured/latest
        setFeaturedVideos(vRes.data.slice(0, 3));
        setFeaturedExperts(eRes.data.slice(0, 3));
        setLatestArticles(aRes.data.slice(0, 2));
      } catch (error) {
        console.error("Error fetching home content", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeContent();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-50 -z-10"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-orange-50 rounded-full blur-3xl opacity-50 -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Left Content */}
            <div className="flex-1 text-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blueprint text-sm font-bold mb-6 tracking-wide uppercase">
                Foundation & Blueprints for future builders
              </span>
              <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-[1.1] mb-6">
                Build Smarter. <br />
                <span className="text-foundation">Build Better.</span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 max-w-xl leading-relaxed">
                Before you build your house, build your knowledge. Bheti & Blueprint helps you 
                make confident construction decisions with simplified tips, expert advice, and 
                practical guides.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-12">
                <Link to="/videos" className="bg-foundation text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition duration-300 flex items-center shadow-lg shadow-orange-200">
                   Start Learning
                </Link>
                <Link to="/consultation" className="bg-white text-blueprint border-2 border-gray-100 px-8 py-4 rounded-xl font-bold text-lg hover:border-blueprint transition duration-300 flex items-center shadow-sm">
                   Talk to an Expert
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-8 border-t border-gray-100 pt-10">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <Briefcase className="h-6 w-6 text-blueprint" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Construction planning</h4>
                    <p className="text-sm text-gray-500">From plot to possession, step-by-step</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-orange-50 rounded-lg">
                    <Star className="h-6 w-6 text-foundation" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Budget & materials</h4>
                    <p className="text-sm text-gray-500">Cost saving tips for concrete results</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Glassmorphic Card Overlay */}
            <div className="flex-1 relative w-full lg:w-auto flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[500px] aspect-square">
                 {/* Main Decorative Card */}
                 <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 rounded-[40px] transform rotate-3 scale-95 opacity-50"></div>
                 <div className="absolute inset-0 bg-white rounded-[40px] shadow-2xl border border-gray-100 p-8 flex flex-col items-center justify-center text-center">
                    <div 
                      className="w-full h-full bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center overflow-hidden relative group cursor-pointer"
                      onClick={() => setShowVideoModal(true)}
                    >
                       <img 
                         src="/assets/hero-visualization.png" 
                         alt="Construction visualization" 
                         className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                       />
                       <div className="absolute inset-0 bg-blueprint/10 group-hover:bg-transparent transition-colors duration-300"></div>
                       
                       <div className="relative z-10 flex flex-col items-center space-y-4">
                         <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg animate-bounce group-hover:animate-none group-hover:scale-110 transition-transform duration-300">
                           <PlayCircle className="h-10 w-10 text-blueprint" />
                         </div>
                         <p className="text-blueprint font-bold text-sm bg-white/80 px-4 py-1 rounded-full backdrop-blur-sm shadow-sm group-hover:bg-white transition-colors duration-300">
                           Watch Platform Overview
                         </p>
                       </div>
                    </div>

                    {/* Floating Info Cards - Adjusted positioning to avoid clipping while maintaining overlap */}
                    <div className="absolute -bottom-4 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center space-x-3 max-w-[200px] z-20">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <CheckCircle2 className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="text-left">
                        <p className="text-xs text-gray-400 font-bold uppercase">Quality</p>
                        <p className="text-sm font-bold text-gray-900 leading-tight">Expert Verified</p>
                      </div>
                    </div>

                    <div className="absolute top-10 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center space-x-3 max-w-[200px] z-20">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Briefcase className="h-6 w-6 text-foundation" />
                      </div>
                      <div className="text-left">
                        <p className="text-xs text-gray-400 font-bold uppercase">Budget</p>
                        <p className="text-sm font-bold text-gray-900 leading-tight">Cost Efficient</p>
                      </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Blog / Top Articles Section */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 flex items-center">
                <BookOpen className="h-8 w-8 text-foundation mr-3" />
                Latest Construction Blogs
              </h2>
              <p className="text-gray-600 mt-2">Insights and guides for your building journey.</p>
            </div>
            <Link to="/articles" className="text-blueprint font-semibold hover:text-orange-600 transition flex items-center hidden sm:flex">
              View All Articles <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          
          {loading ? (
             <div className="flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-blueprint" /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {latestArticles.length > 0 ? latestArticles.map(art => (
                 <Link to={`/articles`} key={art.id} className="bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-start transition duration-200 group">
                    <div className="h-16 w-16 bg-blue-50 text-blueprint rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-blueprint group-hover:text-white transition duration-200">
                      <FileText className="h-8 w-8" />
                    </div>
                    <div className="flex-grow text-center sm:text-left">
                      <div className="flex items-center justify-center sm:justify-start space-x-4 mb-2">
                        <span className="text-xs font-medium text-gray-400">{art.publishedAt ? new Date(art.publishedAt).toLocaleDateString() : 'New'}</span>
                        <span className="text-xs font-medium text-foundation bg-orange-50 px-2 py-1 rounded-full">{art.content?.substring(0, 10).length} min read</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blueprint transition duration-200">{art.title}</h3>
                    </div>
                 </Link>
               )) : (
                 <p className="text-center text-gray-500 col-span-full italic">New articles coming soon!</p>
               )}
            </div>
          )}
          <div className="mt-8 text-center sm:hidden">
            <Link to="/articles" className="inline-flex text-blueprint font-semibold hover:text-orange-600 transition items-center">
              View All Articles <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Videos Section */}
      <section className="py-20 bg-white border-b border-gray-200">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 flex items-center">
                 <PlayCircle className="h-8 w-8 text-foundation mr-3" />
                 Trending Educational Videos
              </h2>
              <p className="text-gray-600 mt-2">Short, practical advice from industry veterans.</p>
            </div>
            <Link to="/videos" className="text-blueprint font-semibold hover:text-orange-600 transition flex items-center hidden sm:flex">
              View Directory <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          {loading ? (
             <div className="flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-blueprint" /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {featuredVideos.length > 0 ? featuredVideos.map(vid => (
                 <div key={vid.id} className="bg-gray-50 rounded-xl overflow-hidden shadow-sm border border-gray-100 group">
                    <a href={vid.url} target="_blank" rel="noreferrer" className="aspect-video bg-gray-200 relative flex items-center justify-center cursor-pointer block">
                      <PlayCircle className="absolute text-foundation h-12 w-12 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition duration-300 z-10" />
                      <div className="absolute inset-0 bg-blueprint opacity-10 group-hover:opacity-20 transition duration-300"></div>
                      <div className="w-full h-full flex items-center justify-center p-4">
                        <span className="text-gray-400 font-bold text-center text-xs line-clamp-2">{vid.title}</span>
                      </div>
                    </a>
                    <div className="p-5">
                      <span className="text-xs font-bold tracking-wide uppercase text-foundation block mb-1">{vid.category}</span>
                      <h3 className="font-bold text-gray-900 line-clamp-2">{vid.title}</h3>
                    </div>
                 </div>
               )) : (
                 <p className="text-center text-gray-500 col-span-full italic">Learning videos coming soon!</p>
               )}
            </div>
          )}
          <div className="mt-8 text-center sm:hidden">
            <Link to="/videos" className="inline-flex text-blueprint font-semibold hover:text-orange-600 transition items-center">
              View Directory <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
         </div>
      </section>

      {/* Featured Experts Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 flex items-center">
                <Users className="h-8 w-8 text-foundation mr-3" />
                Top Rated Experts
              </h2>
              <p className="text-gray-600 mt-2">Book a consultation with certified professionals.</p>
            </div>
            <Link to="/experts" className="text-blueprint font-semibold hover:text-orange-600 transition flex items-center hidden sm:flex">
              Browse All Experts <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          {loading ? (
             <div className="flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-blueprint" /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredExperts.length > 0 ? featuredExperts.map(exp => (
                <div key={exp.id} className="bg-white rounded-xl shadow-md border border-gray-100 p-6 flex flex-col transform hover:-translate-y-1 transition duration-300">
                  <div className="flex items-center mb-4">
                    <div className="h-14 w-14 bg-gradient-to-tr from-foundation to-orange-400 rounded-full flex items-center justify-center text-white mr-4">
                      <UserCircle className="h-8 w-8" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{exp.name}</h3>
                      <p className="text-xs font-medium text-foundation">{exp.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-xs text-gray-500 mb-4 space-x-3">
                    <span className="flex items-center"><Briefcase className="h-3 w-3 mr-1 text-gray-400"/> {exp.experienceYears} Yrs</span>
                    <span className="flex items-center text-yellow-500 font-semibold"><Star className="h-3 w-3 mr-1 fill-current"/> {exp.rating}</span>
                  </div>
                  <Link to="/consultation" className="mt-auto w-full text-center bg-gray-50 text-blueprint font-semibold py-2 rounded border border-gray-200 hover:bg-blueprint hover:text-white transition duration-200">
                    Book Session
                  </Link>
                </div>
              )) : (
                <p className="text-center text-gray-500 col-span-full italic">Expert directory loading...</p>
              )}
            </div>
          )}
          <div className="mt-8 text-center sm:hidden">
            <Link to="/experts" className="inline-flex text-blueprint font-semibold hover:text-orange-600 transition items-center">
              Browse All Experts <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Solution Section (Retained for value proposition) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800" alt="Architectural Plan" className="rounded-2xl shadow-2xl" />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">A Smarter Way to Build</h2>
            <p className="text-xl text-gray-600 mb-8">
              Bheti & Blueprint simplifies the process with structured knowledge and expert guidance. We provide practical knowledge through:
            </p>
            <ul className="space-y-4">
              {[
                'Short learning videos',
                'Expert consultation',
                'Material selection guides',
                'Budget estimation tips',
                'Real construction insights'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center text-lg text-gray-700">
                  <CheckCircle2 className="text-foundation mr-3 h-6 w-6" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {/* Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-blueprint/90 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-colors duration-200"
            >
              <X className="h-6 w-6" />
            </button>
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
              title="Platform Overview"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
          {/* Backdrop Click to Close */}
          <div 
            className="absolute inset-0 -z-10" 
            onClick={() => setShowVideoModal(false)}
          ></div>
        </div>
      )}
      
    </div>
  );
};

export default Home;
