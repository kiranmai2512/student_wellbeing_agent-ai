import React, { useState } from 'react';
import { Search, Filter, Heart, Phone, Book, Users, Globe, Clock } from 'lucide-react';

export function Resources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const resources = [
    {
      id: 1,
      title: 'Anxiety Support Group',
      description: 'Weekly peer support meetings for students dealing with anxiety and stress.',
      category: 'support-groups',
      type: 'Virtual Meeting',
      availability: 'Tuesdays 7PM EST',
      icon: Users,
      urgent: false
    },
    {
      id: 2,
      title: '988 Crisis Lifeline',
      description: '24/7 crisis support for anyone experiencing mental health emergencies.',
      category: 'crisis',
      type: 'Hotline',
      availability: '24/7',
      icon: Phone,
      urgent: true
    },
    {
      id: 3,
      title: 'Mindfulness & Meditation Guide',
      description: 'Learn evidence-based mindfulness techniques to manage stress and improve focus.',
      category: 'self-help',
      type: 'Interactive Guide',
      availability: 'Always Available',
      icon: Heart,
      urgent: false
    },
    {
      id: 4,
      title: 'Student Counseling Services',
      description: 'Professional counseling services available through your school.',
      category: 'professional',
      type: 'In-Person/Virtual',
      availability: 'Mon-Fri 9AM-5PM',
      icon: Users,
      urgent: false
    },
    {
      id: 5,
      title: 'Mental Health First Aid',
      description: 'Learn how to provide initial help to someone experiencing a mental health crisis.',
      category: 'education',
      type: 'Online Course',
      availability: 'Self-Paced',
      icon: Book,
      urgent: false
    },
    {
      id: 6,
      title: 'Crisis Text Line',
      description: 'Text HOME to 741741 for free, confidential support in crisis situations.',
      category: 'crisis',
      type: 'Text Support',
      availability: '24/7',
      icon: Phone,
      urgent: true
    }
  ];

  const categories = [
    { id: 'all', label: 'All Resources' },
    { id: 'crisis', label: 'Crisis Support' },
    { id: 'support-groups', label: 'Support Groups' },
    { id: 'professional', label: 'Professional Help' },
    { id: 'self-help', label: 'Self-Help Tools' },
    { id: 'education', label: 'Educational' }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="py-20 bg-gray-50" id="resources">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Mental Health Resources
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find the right support for your needs from our curated collection of trusted resources.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search resources..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              className="appearance-none bg-white pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>{category.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.map((resource) => (
            <div 
              key={resource.id}
              className={`bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 hover:scale-105 p-6 ${
                resource.urgent ? 'border-l-4 border-red-500' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${resource.urgent ? 'bg-red-100' : 'bg-blue-100'}`}>
                  <resource.icon className={`h-6 w-6 ${resource.urgent ? 'text-red-600' : 'text-blue-600'}`} />
                </div>
                {resource.urgent && (
                  <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                    Urgent
                  </span>
                )}
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{resource.title}</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{resource.description}</p>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center">
                  <Globe className="h-4 w-4 mr-1" />
                  <span>{resource.type}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{resource.availability}</span>
                </div>
              </div>
              
              <button className={`w-full mt-4 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                resource.urgent 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}>
                Access Resource
              </button>
            </div>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No resources found matching your search criteria.</p>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
              className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}