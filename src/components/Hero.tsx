import React from 'react';
import { Brain, Users, Shield, Star } from 'lucide-react';
import { UserType } from '../App';

interface HeroProps {
  setUserType: (type: UserType) => void;
}

export function Hero({ setUserType }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-green-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Your Mental Health
            <span className="text-blue-600 block">Matters</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Connect with AI-powered support, find trusted resources, and build meaningful relationships 
            in a safe community designed for student well-being and success.
          </p>

          {/* User Type Selection */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <button
              onClick={() => setUserType('student')}
              className="group bg-white p-8 rounded-xl shadow-sm hover:shadow-lg border-2 border-transparent hover:border-blue-200 transition-all duration-200 hover:scale-105"
            >
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                <Brain className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">I'm a Student</h3>
              <p className="text-gray-600 text-sm">Get personalized support and connect with resources</p>
            </button>

            <button
              onClick={() => setUserType('parent')}
              className="group bg-white p-8 rounded-xl shadow-sm hover:shadow-lg border-2 border-transparent hover:border-green-200 transition-all duration-200 hover:scale-105"
            >
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">I'm a Parent</h3>
              <p className="text-gray-600 text-sm">Support your child's well-being journey</p>
            </button>

            <button
              onClick={() => setUserType('counselor')}
              className="group bg-white p-8 rounded-xl shadow-sm hover:shadow-lg border-2 border-transparent hover:border-orange-200 transition-all duration-200 hover:scale-105"
            >
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-200 transition-colors">
                <Shield className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">I'm a Counselor</h3>
              <p className="text-gray-600 text-sm">Access professional tools and resources</p>
            </button>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
              <div className="text-sm text-gray-600">AI Support Available</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
              <div className="text-sm text-gray-600">Trusted Resources</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">10k+</div>
              <div className="text-sm text-gray-600">Students Helped</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Star className="h-6 w-6 text-yellow-400 fill-current" />
                <span className="text-3xl font-bold text-yellow-600 ml-1">4.9</span>
              </div>
              <div className="text-sm text-gray-600">User Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}