import { Droplets, Wrench, ShieldCheck } from 'lucide-react';

export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-primary-sea font-semibold tracking-wider uppercase mb-3">Our Work</p>
            <h2 className="text-4xl md:text-5xl font-bold text-primary-dark mb-6 leading-tight">
              Great Service, Great Value!
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Whether it’s a small repair or a major emergency, customers can rely on us for prompt service and quality workmanship. We can fix your problem and clean up your water damage.
            </p>
            <a href="#contact" className="inline-block bg-primary text-primary-dark px-8 py-3.5 rounded-full font-medium hover:bg-yellow-400 transition-colors text-lg">
              Learn More
            </a>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-primary-light p-4 rounded-xl mr-6 text-primary-sea">
                <Droplets size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary-dark">Water Heater Repair & Installation</h3>
            </div>
            <div className="flex items-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-primary-light p-4 rounded-xl mr-6 text-primary-sea">
                <Wrench size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary-dark">Sewer and Water Line Repair and Service</h3>
            </div>
            <div className="flex items-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-primary-light p-4 rounded-xl mr-6 text-primary-sea">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary-dark">Drain Service and Repair</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
