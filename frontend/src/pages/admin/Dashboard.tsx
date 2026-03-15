import { Video, Users, FileText, MessageSquare, ArrowUpRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import api from '../../services/api';

const Dashboard = () => {
  const [counts, setCounts] = useState({ videos: 0, experts: 0, articles: 0, consultations: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // Fire all requests in parallel
        const [videosRes, expertsRes, articlesRes, consultationsRes] = await Promise.all([
          api.get('/videos'),
          api.get('/experts'),
          api.get('/articles'),
          api.get('/consultations').catch(() => ({ data: [] })) // Handle admin auth missing gracefully if needed
        ]);
        
        setCounts({
          videos: videosRes.data.length,
          experts: expertsRes.data.length,
          articles: articlesRes.data.length,
          consultations: consultationsRes.data?.length || 0,
        });
      } catch (error) {
        console.error("Failed to fetch dashboard metrics", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = [
    { name: 'Total Videos', value: counts.videos, icon: Video, color: 'bg-blue-500', link: '/admin/videos' },
    { name: 'Experts Directory', value: counts.experts, icon: Users, color: 'bg-green-500', link: '/admin/experts' },
    { name: 'Published Articles', value: counts.articles, icon: FileText, color: 'bg-purple-500', link: '/admin/articles' },
    { name: 'Pending Consultations', value: counts.consultations, icon: MessageSquare, color: 'bg-foundation', link: '/admin/consultations' },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full min-h-[50vh]">
        <Loader2 className="h-8 w-8 text-blueprint animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Platform Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-md transition">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.color} text-white`}>
                  <Icon className="h-6 w-6" />
                </div>
                <Link to={stat.link} className="text-gray-400 hover:text-blueprint">
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-sm font-medium text-gray-500">{stat.name}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions Mock */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/admin/videos" className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition border border-gray-200">
              <Video className="h-6 w-6 text-blue-500 mb-2" />
              <span className="text-sm font-medium text-gray-700">Add Video</span>
            </Link>
            <Link to="/admin/articles" className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition border border-gray-200">
              <FileText className="h-6 w-6 text-purple-500 mb-2" />
              <span className="text-sm font-medium text-gray-700">Write Article</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
