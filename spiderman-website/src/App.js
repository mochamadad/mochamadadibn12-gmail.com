import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const movies = [
    {
      title: "Spider-Man: No Way Home",
      year: "2021",
      description: "Peter Parker's identity is revealed, causing chaos in his life."
    },
    {
      title: "Spider-Man: Far From Home",
      year: "2019",
      description: "Peter Parker goes on a European vacation with his friends."
    },
    {
      title: "Spider-Man: Homecoming",
      year: "2017",
      description: "Peter Parker balances high school life with being Spider-Man."
    },
    {
      title: "The Amazing Spider-Man",
      year: "2012",
      description: "Peter Parker discovers his father's secrets and becomes Spider-Man."
    },
    {
      title: "Spider-Man Trilogy",
      year: "2002-2007",
      description: "The original trilogy starring Tobey Maguire as Spider-Man."
    }
  ];

  const powers = [
    {
      name: "Super Strength",
      description: "Enhanced physical strength allowing him to lift heavy objects"
    },
    {
      name: "Wall Crawling",
      description: "Ability to stick to and climb walls and ceilings"
    },
    {
      name: "Spider-Sense",
      description: "Precognitive ability to sense danger before it happens"
    },
    {
      name: "Web Shooting",
      description: "Creates and shoots strong webs from web-shooters"
    },
    {
      name: "Enhanced Agility",
      description: "Superhuman agility, reflexes, and balance"
    },
    {
      name: "Accelerated Healing",
      description: "Heals faster than normal humans from injuries"
    }
  ];

  const villains = [
    { name: "Green Goblin", description: "Norman Osborn's alter ego" },
    { name: "Doctor Octopus", description: "Scientist with mechanical arms" },
    { name: "Venom", description: "Alien symbiote with Spider-Man's powers" },
    { name: "Sandman", description: "Can transform his body into sand" },
    { name: "Electro", description: "Controls and generates electricity" },
    { name: "Mysterio", description: "Master of illusions and special effects" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-spiderman-dark to-gray-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-spiderman-dark/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-hero text-spiderman-red tracking-wider">
              SPIDER-MAN
            </h1>
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'powers', 'movies', 'villains'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`text-white hover:text-spiderman-red transition-colors duration-300 uppercase font-semibold ${
                    activeSection === section ? 'text-spiderman-red' : ''
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-spiderman-red/20 via-transparent to-spiderman-blue/20"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(230, 36, 41, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 80% 80%, rgba(43, 76, 126, 0.1) 0%, transparent 50%)`
        }}></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="animate-fade-in">
            <h2 className="text-7xl md:text-9xl font-hero text-white mb-6 tracking-wider drop-shadow-2xl">
              SPIDER-MAN
            </h2>
            <p className="text-2xl md:text-4xl text-spiderman-red font-bold mb-8 animate-pulse">
              YOUR FRIENDLY NEIGHBORHOOD HERO
            </p>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-12">
              With great power comes great responsibility. Discover the amazing world of Spider-Man.
            </p>
            <button
              onClick={() => scrollToSection('about')}
              className="bg-spiderman-red hover:bg-red-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-110 shadow-2xl"
            >
              Explore Now
            </button>
          </div>
        </div>

        {/* Animated Web Pattern */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-spiderman-dark to-transparent"></div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-5xl font-hero text-center text-spiderman-red mb-12 tracking-wider">
            ABOUT SPIDER-MAN
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-spiderman-red/10 to-spiderman-blue/10 p-8 rounded-2xl backdrop-blur-sm border border-spiderman-red/20">
              <h3 className="text-3xl font-bold text-white mb-4">Peter Parker</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-4">
                Peter Parker was an ordinary high school student until he was bitten by a radioactive spider. 
                This bite gave him incredible spider-like abilities, transforming him into the amazing Spider-Man.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                After the tragic loss of his Uncle Ben, Peter learned that "with great power comes great responsibility," 
                a lesson that guides him as he protects New York City from various threats.
              </p>
            </div>
            <div className="bg-gradient-to-br from-spiderman-blue/10 to-spiderman-red/10 p-8 rounded-2xl backdrop-blur-sm border border-spiderman-blue/20">
              <h3 className="text-3xl font-bold text-white mb-4">The Hero</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-4">
                Spider-Man is known for his quick wit, acrobatic fighting style, and unwavering dedication to protecting 
                the innocent. He swings through the streets of New York, always ready to help those in need.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Despite facing numerous challenges and powerful villains, Spider-Man never gives up. His determination 
                and sense of justice make him one of the most beloved superheroes of all time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Powers Section */}
      <section id="powers" className="py-20 px-6 bg-gradient-to-b from-transparent via-spiderman-red/5 to-transparent">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-5xl font-hero text-center text-spiderman-red mb-12 tracking-wider">
            POWERS & ABILITIES
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {powers.map((power, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-6 rounded-xl backdrop-blur-sm border border-spiderman-red/30 hover:border-spiderman-red transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-spiderman-red/20"
              >
                <h3 className="text-2xl font-bold text-spiderman-red mb-3">{power.name}</h3>
                <p className="text-gray-300">{power.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Movies Section */}
      <section id="movies" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-5xl font-hero text-center text-spiderman-red mb-12 tracking-wider">
            MOVIES
          </h2>
          <div className="space-y-6">
            {movies.map((movie, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-spiderman-blue/20 to-spiderman-red/20 p-6 rounded-xl backdrop-blur-sm border border-gray-700 hover:border-spiderman-red transition-all duration-300 transform hover:translate-x-2"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">{movie.title}</h3>
                    <p className="text-gray-300 mb-2">{movie.description}</p>
                  </div>
                  <div className="text-spiderman-red font-bold text-xl md:ml-6 mt-2 md:mt-0">
                    {movie.year}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Villains Section */}
      <section id="villains" className="py-20 px-6 bg-gradient-to-b from-transparent via-spiderman-blue/5 to-transparent">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-5xl font-hero text-center text-spiderman-red mb-12 tracking-wider">
            ROGUES GALLERY
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {villains.map((villain, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-red-900/20 to-gray-900/50 p-6 rounded-xl backdrop-blur-sm border border-red-800/30 hover:border-red-600 transition-all duration-300 transform hover:scale-105"
              >
                <h3 className="text-2xl font-bold text-red-400 mb-3">{villain.name}</h3>
                <p className="text-gray-300">{villain.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-spiderman-dark border-t border-spiderman-red/20">
        <div className="container mx-auto text-center">
          <h3 className="text-3xl font-hero text-spiderman-red mb-4 tracking-wider">SPIDER-MAN</h3>
          <p className="text-gray-400 mb-4">
            "With great power comes great responsibility"
          </p>
          <p className="text-gray-500 text-sm">
            © 2024 Spider-Man Fan Website. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
