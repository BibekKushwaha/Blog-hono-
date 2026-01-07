import React from 'react';
import { Link } from 'react-router-dom';

interface SignUpFormProps {
  formData: {
    username: string;
    password: string; 
    name?: string;
  };
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const SignUpForm: React.FC<SignUpFormProps> = ({ formData, onInputChange, onSubmit }) => {
  return (
    <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-12 lg:p-16">
      <div className="w-full max-w-md space-y-8 animate-fade-in">
        {/* Header */}
        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-zinc-900 dark:text-zinc-50 tracking-tight leading-tight animate-slide-up">
            Create an account
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 animate-slide-up animation-delay-100">
            Already have an account?{' '}
            <Link
              to="/signin"
              className="text-zinc-900 dark:text-zinc-50 font-medium hover:underline underline-offset-4 decoration-2 decoration-zinc-400 dark:decoration-zinc-500 transition-all duration-200"
            >
              Login
            </Link>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} className="space-y-6 animate-slide-up animation-delay-200">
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
              onChange={onInputChange}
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
              onChange={onInputChange}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-400 focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          {/* name   Field */}
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Name
            </label>
            <input
              type="name"
              id="name"
              name="name"
              value={formData.name}
              onChange={onInputChange}
              placeholder="m@example.com"
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-400 focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900 dark:focus:ring-zinc-400 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUpForm;
