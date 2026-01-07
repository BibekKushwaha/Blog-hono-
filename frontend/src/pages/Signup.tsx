import React, { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import SignUpForm from '../components/Auth';
import TestimonialPanel from '../components/Quotes';
import { type SignupInput } from '@bibek33/common';
import axios from 'axios';
import { BACKEND_URL } from '../AppContext';
import { useNavigate } from 'react-router-dom';

export default function SignUpPage() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [formData, setFormData] = useState<SignupInput>({
    username: '',
    password: '',
    name: ''
  });

  const navigate = useNavigate();

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    sendRequest();
  };

  async function sendRequest(){

    try {
      const response = await axios.post(`${BACKEND_URL}/api/v1/user/signup`,{
        ...formData
      });
      console.log(response);
      if(response){
        localStorage.setItem('token', response.data.token);
        alert('User created successfully');
        navigate('/blog');
      } else {
        alert('Something went wrong');
      }                 
    } catch (error) {
        console.log(error); 
    }
    

  }

  return (
    <div className={theme}>
      <div className="min-h-screen flex flex-col md:flex-row relative bg-white dark:bg-zinc-900 transition-colors duration-300">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="absolute top-6 right-6 z-50 p-3 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all duration-300 shadow-sm hover:shadow-md group"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5 text-zinc-700 dark:text-zinc-300 group-hover:rotate-12 transition-transform duration-300" />
          ) : (
            <Sun className="w-5 h-5 text-zinc-300 dark:text-zinc-300 group-hover:rotate-45 transition-transform duration-300" />
          )}
        </button>

        {/* Left Section - Sign Up Form */}
        <SignUpForm
          formData={formData}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
        />

        {/* Right Section - Testimonial */}
        <TestimonialPanel />

        <style>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes scaleIn {
            from {
              opacity: 0;
              transform: scale(0.8);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          .animate-fade-in {
            animation: fadeIn 0.6s ease-out forwards;
          }

          .animate-slide-up {
            animation: slideUp 0.6s ease-out forwards;
          }

          .animate-scale-in {
            animation: scaleIn 0.5s ease-out forwards;
          }

          .animation-delay-100 {
            animation-delay: 0.1s;
            opacity: 0;
          }

          .animation-delay-200 {
            animation-delay: 0.2s;
            opacity: 0;
          }

          .animation-delay-300 {
            animation-delay: 0.3s;
            opacity: 0;
          }

          .animation-delay-400 {
            animation-delay: 0.4s;
            opacity: 0;
          }

          .animation-delay-500 {
            animation-delay: 0.5s;
            opacity: 0;
          }

          @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;600;700&display=swap');

          .font-serif {
            font-family: 'Crimson Pro', Georgia, serif;
          }
        `}</style>
      </div>
    </div>
  );
}
