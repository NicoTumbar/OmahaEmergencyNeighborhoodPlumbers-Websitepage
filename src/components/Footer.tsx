export default function Footer() {
  return (
    <footer className="bg-primary-sea text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <a href="#" className="text-2xl font-bold text-white tracking-tight mb-6 block">
              Omaha<span className="text-primary">Plumbers</span>
            </a>
            <p className="text-white/70 mb-6">
              We'll take care of all your plumbing needs. Fast, reliable, and available 24/7.
            </p>
            <p className="text-white/70">
              Mon - Sun: 24 Hours<br/>
              Emergency Service Available
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Links</h4>
            <ul className="space-y-4 text-white/70">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#faq" className="hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-white/70">
              <li>Emergency Plumbing</li>
              <li>Drain Cleaning</li>
              <li>Water Heater Repair</li>
              <li>Leak Detection</li>
              <li>Sewer Line Repair</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-2xl font-bold text-primary mb-4">(402) 256-6236</h4>
            <p className="text-white/70 mb-6">
              We provide a free estimate for complex jobs. Call us anytime for immediate assistance.
            </p>
            <a href="tel:4022566236" className="inline-block bg-primary text-primary-dark px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition-colors">
              Request an Estimate
            </a>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Omaha Emergency Neighborhood Plumbers. All Rights Reserved.
          </p>
          <div className="text-white/30 text-xs text-center md:text-right max-w-2xl">
            Omaha emergency plumber | 24 hour plumber Omaha NE | emergency plumbing Omaha | drain cleaning Omaha | water heater repair Omaha | licensed plumber Omaha Nebraska | plumber near me Omaha | Omaha plumbing services | 24/7 plumbing Omaha | fast emergency plumber Omaha
          </div>
        </div>
      </div>
    </footer>
  );
}
