import { MapPin, Phone, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-primary-sea font-semibold tracking-wider uppercase mb-3">Contact Us</p>
            <h2 className="text-4xl md:text-5xl font-bold text-primary-dark mb-8">
              Request Service
            </h2>
            <p className="text-gray-600 mb-10 text-lg">
              Need a plumber fast? Call us immediately for emergencies or fill out the form to request a scheduled service. We serve Omaha, Nebraska and surrounding neighborhoods.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-primary-light p-3 rounded-full text-primary-sea mr-4 mt-1">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary-dark mb-1">Location</h4>
                  <p className="text-gray-600">2411 S 156th Cir #46E<br/>Omaha, NE 68130, United States</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-primary-light p-3 rounded-full text-primary-sea mr-4 mt-1">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary-dark mb-1">Phone</h4>
                  <a href="tel:4022566236" className="text-gray-600 hover:text-primary-sea transition-colors">(402) 256-6236</a>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-primary-light p-3 rounded-full text-primary-sea mr-4 mt-1">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary-dark mb-1">Hours</h4>
                  <p className="text-gray-600">Open 24 hours a day, 7 days a week</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-primary-light p-10 rounded-3xl">
            <h3 className="text-2xl font-bold text-primary-dark mb-6">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white" placeholder="(402) 555-0123" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Service Needed</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white">
                  <option>Emergency Plumbing</option>
                  <option>Drain Cleaning</option>
                  <option>Water Heater Repair</option>
                  <option>Leak Detection</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white" placeholder="Describe your plumbing issue..."></textarea>
              </div>
              <button type="submit" className="w-full bg-primary text-primary-dark py-4 rounded-xl font-bold hover:bg-yellow-400 transition-colors text-lg">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
