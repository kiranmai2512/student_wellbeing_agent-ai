import React from 'react';
import { Heart, Menu, X, User } from 'lucide-react';
import { UserType } from '../App';

interface HeaderProps {
  userType: UserType;
  setUserType: (type: UserType) => void;
}

export function Header({ userType, setUserType }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Heart className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">WellnessConnect</h1>
              <p className="text-xs text-gray-500">AI-Powered Student Support</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#resources" className="text-gray-700 hover:text-blue-600 transition-colors">Resources</a>
            <a href="#support" className="text-gray-700 hover:text-blue-600 transition-colors">Support</a>
            <a href="#community" className="text-gray-700 hover:text-blue-600 transition-colors">Community</a>
            <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">About</a>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {userType ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-lg">
                  <User className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-700 capitalize">{userType}</span>
                </div>
                <button
                  onClick={() => setUserType(null)}
                  className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => setUserType('student')}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Get Started
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-2">
              <a href="#resources" className="text-gray-700 hover:text-blue-600 py-2 transition-colors">Resources</a>
              <a href="#support" className="text-gray-700 hover:text-blue-600 py-2 transition-colors">Support</a>
              <a href="#community" className="text-gray-700 hover:text-blue-600 py-2 transition-colors">Community</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 py-2 transition-colors">About</a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}