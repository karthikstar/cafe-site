import { ImageWithFallback } from './figma/ImageWithFallback';
import { Coffee } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1739723745132-97df9db49db2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwY2FmZSUyMGludGVyaW9yfGVufDF8fHx8MTc2NjQ2NDc0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Cozy cafe interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      
      <div className="relative z-10 text-center text-white px-4">
        <div className="flex justify-center mb-6">
          <Coffee size={64} strokeWidth={1.5} />
        </div>
        <h1 className="mb-4">The Cozy Cup</h1>
        <p className="max-w-2xl mx-auto mb-8">
          A warm and welcoming space where great coffee meets good company. 
          Experience artisanal brews and freshly baked pastries in our charming café.
        </p>
        <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full transition-colors">
          View Menu
        </button>
      </div>
    </section>
  );
}
