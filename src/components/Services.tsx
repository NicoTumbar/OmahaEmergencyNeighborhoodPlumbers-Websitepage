import { ArrowRight } from 'lucide-react';

const services = [
  {
    label: 'Emergency',
    title: 'Emergency Plumbing',
    desc: '24/7 rapid response for burst pipes, overflowing toilets, flooding, and severe leaks.',
    img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600'
  },
  {
    label: 'Maintenance',
    title: 'Drain Cleaning',
    desc: 'Professional drain cleaning, clog removal, and sewer line inspection services.',
    img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=600'
  },
  {
    label: 'Repair',
    title: 'Water Heaters',
    desc: 'Expert water heater repair, replacement, and installation for residential and commercial.',
    img: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=600'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-primary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-primary-sea font-semibold tracking-wider uppercase mb-3">Our Services</p>
        <h2 className="text-4xl md:text-5xl font-bold text-primary-dark mb-16">
          What Can We Help You With?
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12 text-left">
          {services.map((srv, idx) => (
            <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <img src={srv.img} alt={srv.title} className="w-full h-64 object-cover" referrerPolicy="no-referrer" />
              <div className="p-8">
                <p className="text-primary-sea text-sm font-semibold mb-2">{srv.label}</p>
                <h3 className="text-2xl font-bold text-primary-dark mb-4">{srv.title}</h3>
                <p className="text-gray-600 mb-6">{srv.desc}</p>
                <a href="#contact" className="inline-flex items-center text-primary-dark font-medium hover:text-primary transition-colors border-b border-primary-dark pb-1">
                  Explore <ArrowRight size={16} className="ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <a href="#contact" className="inline-block bg-primary text-primary-dark px-8 py-3.5 rounded-full font-medium hover:bg-yellow-400 transition-colors text-lg">
          More Services
        </a>
      </div>
    </section>
  );
}
