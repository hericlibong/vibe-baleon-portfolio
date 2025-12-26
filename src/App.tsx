import React from 'react';
import { Sun, Moon, Github, Linkedin, Twitter, ArrowRight, Star } from 'lucide-react';
import { projects, posts } from './data';

const App = () => {
  const [darkMode, setDarkMode] = React.useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="flex min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
        {/* Sidebar */}
        <aside className="w-full md:w-1/3 lg:w-1/4 p-6 sticky top-0 h-screen">
          <div className="text-center">
            <img
              src="https://via.placeholder.com/150"
              alt="Profile"
              className="w-32 h-32 rounded-full mx-auto mb-4"
            />
            <h1 className="text-3xl font-serif font-bold mb-2">Baleon</h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">Product Designer</p>
            <div className="flex justify-center space-x-4">
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-primary">
                <Github size={24} />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-primary">
                <Linkedin size={24} />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-primary">
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="w-full md:w-2/3 lg:w-3/4 p-6 overflow-y-auto">
          {/* Hero Section */}
          <section className="mb-16">
            <h2 className="text-4xl font-serif italic mb-4">Crafting Digital Experiences</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              I design beautiful and functional digital products that users love.
            </p>
          </section>

          {/* Product Design Showcase */}
          <section className="mb-16">
            <h2 className="text-4xl font-serif font-bold mb-12">Product Design Showcase</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-2xl font-serif font-bold mb-2">{project.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">{project.description}</p>
                    <p className="text-gray-500 dark:text-gray-400">{project.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* All Projects Button */}
          <div className="text-center py-8">
            <button className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-8 py-3 rounded-full hover:bg-gray-700 dark:hover:bg-gray-200 transition-colors flex items-center space-x-2 mx-auto">
              <span>All Projects</span>
              <ArrowRight size={20} />
            </button>
          </div>

          {/* Trusted by Professionals */}
          <section className="mb-16">
            <h2 className="text-4xl font-serif font-bold mb-12">Trusted by Professionals</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <img
                    src="https://via.placeholder.com/50"
                    alt="Avatar"
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-bold">Jane Smith</h4>
                    <div className="flex text-yellow-500">
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  John's designs are top-notch. He understands user needs and delivers exceptional results.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <img
                    src="https://via.placeholder.com/50"
                    alt="Avatar"
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-bold">Mike Johnson</h4>
                    <div className="flex text-yellow-500">
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  Working with John was a pleasure. His attention to detail is unmatched.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <img
                    src="https://via.placeholder.com/50"
                    alt="Avatar"
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-bold">Sarah Williams</h4>
                    <div className="flex text-yellow-500">
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  John's designs have significantly improved our user engagement.
                </p>
              </div>
            </div>
          </section>

          {/* Latest Articles */}
          <section className="mb-16">
            <h2 className="text-4xl font-serif font-bold mb-12">Latest Articles</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-serif font-bold mb-2">{post.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">{post.description}</p>
                    <p className="text-gray-500 dark:text-gray-400">{post.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default App;