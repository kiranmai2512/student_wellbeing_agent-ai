import React, { useState } from 'react';
import { BarChart3, Heart, MessageSquare, Calendar, AlertTriangle, TrendingUp, Phone, Mail } from 'lucide-react';

export function ParentDashboard() {
  const [selectedTab, setSelectedTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'wellbeing', label: 'Well-being', icon: Heart },
    { id: 'communication', label: 'Communication', icon: MessageSquare },
    { id: 'resources', label: 'Resources', icon: Calendar }
  ];

  const wellnessData = {
    currentMood: 7,
    weeklyAverage: 6.8,
    trend: 'improving',
    lastCheckIn: '2 hours ago'
  };

  const recentActivities = [
    { date: 'Today', activity: 'Completed anxiety coping worksheet', type: 'positive' },
    { date: 'Yesterday', activity: 'Attended peer support group', type: 'positive' },
    { date: '2 days ago', activity: 'Used crisis support resources', type: 'alert' },
    { date: '3 days ago', activity: 'Completed mindfulness session', type: 'positive' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Parent Dashboard</h1>
          <p className="text-gray-600">Monitor and support your child's mental health journey</p>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-1 bg-white p-1 rounded-lg shadow-sm">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedTab === tab.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Overview Tab */}
        {selectedTab === 'overview' && (
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Current Mood</p>
                    <p className="text-2xl font-bold text-blue-600">{wellnessData.currentMood}/10</p>
                  </div>
                  <Heart className="h-8 w-8 text-blue-500" />
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Weekly Average</p>
                    <p className="text-2xl font-bold text-green-600">{wellnessData.weeklyAverage}/10</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-500" />
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Trend</p>
                    <p className="text-2xl font-bold text-green-600 capitalize">{wellnessData.trend}</p>
                  </div>
                  <BarChart3 className="h-8 w-8 text-green-500" />
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Last Check-in</p>
                    <p className="text-2xl font-bold text-gray-600">{wellnessData.lastCheckIn}</p>
                  </div>
                  <Calendar className="h-8 w-8 text-gray-500" />
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.type === 'positive' ? 'bg-green-500' : 'bg-orange-500'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.activity}</p>
                      <p className="text-xs text-gray-500">{activity.date}</p>
                    </div>
                    {activity.type === 'alert' && (
                      <AlertTriangle className="h-4 w-4 text-orange-500" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Communication Tab */}
        {selectedTab === 'communication' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Communication Tips</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">Starting Conversations</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• "How was your day today?" (then really listen)</li>
                    <li>• "I noticed you seemed stressed. Want to talk?"</li>
                    <li>• "What's been the best part of your week?"</li>
                    <li>• "Is there anything on your mind?"</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">Active Listening</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Put away devices and give full attention</li>
                    <li>• Ask follow-up questions</li>
                    <li>• Validate their feelings</li>
                    <li>• Avoid immediate problem-solving</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Emergency Contacts</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
                  <Phone className="h-5 w-5 text-red-600" />
                  <div>
                    <p className="font-medium text-red-900">Crisis Hotline: 988</p>
                    <p className="text-sm text-red-700">24/7 crisis support</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                  <Mail className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-blue-900">School Counselor: counselor@school.edu</p>
                    <p className="text-sm text-blue-700">Response within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other tabs can be implemented similarly */}
      </div>
    </div>
  );
}