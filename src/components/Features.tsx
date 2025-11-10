import React from 'react';
import { Bot, Heart, Users, BookOpen, Phone, Lightbulb } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: Bot,
      title: 'AI-Powered Support',
      description: 'Get instant, personalized guidance from our empathetic AI assistant trained in mental health support.',
      color: 'blue'
    },
    {
      icon: Heart,
      title: 'Wellness Tracking',
      description: 'Monitor your emotional well-being with daily check-ins and personalized insights.',
      color: 'red'
    },
    {
      icon: Users,
      title: 'Peer Community',
      description: 'Connect with other students in a safe, moderated environment for shared experiences.',
      color: 'green'
    },
    {
      icon: BookOpen,
      title: 'Resource Library',
      description: 'Access curated mental health resources, articles, and self-help tools.',
      color: 'purple'
    },
    {
      icon: Phone,
      title: 'Crisis Support',
      description: 'Immediate access to crisis hotlines and emergency mental health services.',
      color: 'orange'
    },
    {
      icon: Lightbulb,
      title: 'Coping Strategies',
      description: 'Learn evidence-based techniques for managing stress, anxiety, and emotional challenges.',
      color: 'yellow'
    }
  ];

  const colorMap = {
    blue: 'bg-blue-100 text-blue-600',
    red: 'bg-red-100 text-red-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
    orange: 'bg-orange-100 text-orange-600',
    yellow: 'bg-yellow-100 text-yellow-600'
  };

  return (
    <section className="py-20 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Support Ecosystem
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform combines cutting-edge AI technology with human empathy to create 
            a comprehensive support system for student mental health and well-being.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              <div className={`w-12 h-12 rounded-lg ${colorMap[feature.color as keyof typeof colorMap]} flex items-center justify-center mb-4`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}