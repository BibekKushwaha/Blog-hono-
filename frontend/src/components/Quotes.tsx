import React from 'react';

const TestimonialPanel: React.FC = () => {
  return (
    <div className="w-full hidden md:block md:w-1/2  bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center p-8 md:p-12 lg:p-16 border-t md:border-t-0 md:border-l border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
          <div className="max-w-lg space-y-8 animate-fade-in animation-delay-300">
            {/* Quote Icon */}
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-zinc-900 dark:bg-zinc-100 animate-scale-in animation-delay-400">
              <svg
                className="w-6 h-6 text-white dark:text-zinc-900"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            {/* Quote Text */}
            <blockquote className="space-y-6 animate-slide-up animation-delay-500">
              <p className="text-2xl md:text-3xl font-serif leading-relaxed text-zinc-800 dark:text-zinc-200">
                "The customer service I received was exceptional. The support team went above and beyond to address my concerns."
              </p>

              {/* Author */}
              <div className="space-y-1 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Jules Winnfield
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  CEO, Acme Inc
                </p>
              </div>
            </blockquote>
          </div>
        </div>
  );
};

export default TestimonialPanel;
