import React, { useState } from 'react';
import { type SignInInput } from '@bibek33/common';
import TestimonialPanel from '../components/Quotes';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { BACKEND_URL } from '../AppContext';
import { useNavigate } from 'react-router-dom';

const SignInPage = () => {
  
    const [formData, setFormData] = useState< SignInInput>({
    username: '',
    password: ''
  });

  const navigate = useNavigate();
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    Signin();
  };

  async function Signin() {
    const response = await axios.post(`${BACKEND_URL}/api/v1/user/signin`,{
      ...formData
    }); 

    if(response){
      localStorage.setItem('token', response.data.token);
      alert('User signed in successfully');
      navigate('/blog');
    } else {
      alert('Something went wrong');
    }
  }

  return (
    <div >

    <div className="min-h-screen flex flex-col md:flex-row relative bg-white dark:bg-zinc-900 transition-colors duration-300">

    <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-12 lg:p-16">
      <div className="w-full max-w-md space-y-8 animate-fade-in">
        {/* Header */}
        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-zinc-900 dark:text-zinc-50 tracking-tight leading-tight animate-slide-up">
            Sign in to your account
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 animate-slide-up animation-delay-100">
            Don't have an account?{' '}
            <Link
              to="/signup"
              className="text-zinc-900 dark:text-zinc-50 font-medium hover:underline underline-offset-4 decoration-2 decoration-zinc-400 dark:decoration-zinc-500 transition-all duration-200"
            >
              Sign up
            </Link>
          </p>
        </div>

        {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 animate-slide-up animation-delay-200">
          {/* Username Field */}
          <div className="space-y-2">
            <label
              htmlFor="username"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="Enter your username"
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-400 focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          

          {/* Password Field */}
          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-400 focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900 dark:focus:ring-zinc-400 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
    <TestimonialPanel/>

    </div>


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
  );
};

export default SignInPage;
