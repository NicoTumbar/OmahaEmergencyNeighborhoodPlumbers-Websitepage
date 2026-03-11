import { Clock, Loader2 } from 'lucide-react';
import { useGeneratedImage } from '../hooks/useGeneratedImage';

export default function About() {
  const { imageUrl, loading } = useGeneratedImage(
    'A highly realistic, unedited, candid photograph of a professional plumber working on copper pipes under a sink. Natural lighting, authentic work clothes, dirty hands, shot on a DSLR camera, 35mm lens, photorealistic, indistinguishable from a real photograph.',
    'plumber-working-realistic'
  );

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-xl w-full relative z-10 bg-gray-100 flex items-center justify-center h-[400px] md:h-[500px]">
              {loading ? (
                <div className="flex flex-col items-center text-gray-400">
                  <Loader2 className="w-10 h-10 animate-spin mb-4" />
                  <p>Loading image...</p>
                </div>
              ) : imageUrl ? (
                <img 
                  src={imageUrl} 
                  alt="Plumber working on pipes" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="text-gray-400">Failed to load image</div>
              )}
            </div>
            <div className="absolute top-8 md:top-16 -left-4 md:-left-8 bg-primary w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center shadow-lg border-4 border-white z-30">
              <Clock className="text-primary-dark w-8 h-8 md:w-10 md:h-10" />
            </div>
          </div>
          
          <div>
            <p className="text-primary-sea font-semibold tracking-wider uppercase mb-3">About Us</p>
            <h2 className="text-4xl md:text-5xl font-bold text-primary-dark mb-6 leading-tight">
              We Respond To Your Call Quickly
            </h2>
            <p className="text-gray-600 mb-6 text-lg">
              Omaha Emergency Neighborhood Plumbers is a reliable neighborhood plumbing service dedicated to helping the Omaha community. We handle everything from burst pipes and clogged drains to water heater failures and sewer line issues.
            </p>
            <p className="text-gray-600 mb-8 text-lg">
              Our mission is to provide dependable plumbing services, honest pricing, and exceptional customer care. With our experienced and licensed professionals, you can trust us for prompt service and quality workmanship.
            </p>
            <a href="tel:4022566236" className="inline-block bg-primary text-primary-dark px-8 py-3.5 rounded-full font-medium hover:bg-yellow-400 transition-colors text-lg">
              Request a plumber
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
