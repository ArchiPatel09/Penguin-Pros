import React from 'react';

const Services = () => {
  const services = [
    {
      title: 'Home Cleaning',
      description: 'Thorough cleaning services that leave your home sparkling clean and fresh.',
      icon: '🧹',
      features: ['Deep cleaning', 'Regular maintenance', 'Eco-friendly products']
    },
    {
      title: 'Landscaping',
      description: 'Professional garden and yard maintenance to keep your outdoor spaces beautiful.',
      icon: '🌿',
      features: ['Lawn care', 'Garden design', 'Seasonal cleanup']
    },
    {
      title: 'Plumbing',
      description: 'Expert plumbing services for repairs, installations, and maintenance.',
      icon: '🔧',
      features: ['Leak repairs', 'Fixture installation', 'Drain cleaning']
    },
    {
      title: 'Electrical',
      description: 'Certified electricians for all your electrical needs and safety inspections.',
      icon: '⚡',
      features: ['Wiring installation', 'Safety checks', 'Lighting solutions']
    },
    {
      title: 'Painting',
      description: 'Professional painting services for interior and exterior projects.',
      icon: '🎨',
      features: ['Color consultation', 'Surface preparation', 'Quality finishes']
    },
    {
      title: 'Moving Help',
      description: 'Stress-free moving assistance with careful handling of your belongings.',
      icon: '📦',
      features: ['Packing services', 'Loading/unloading', 'Furniture assembly']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive professional services delivered with excellence and care. 
            Whatever you need, our penguin pros have you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <ul className="space-y-1">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-sm text-gray-500 flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300">
                Learn More
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Not Sure What You Need?</h2>
          <p className="text-gray-600 mb-6">
            Our team is here to help you find the perfect service solution.
          </p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;