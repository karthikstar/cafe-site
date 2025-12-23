import { Heart, Users, Award } from 'lucide-react';

const features = [
  {
    icon: Heart,
    title: 'Crafted with Love',
    description: 'Every cup and pastry is made with passion and attention to detail',
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'We believe in creating a space where everyone feels welcome and at home',
  },
  {
    icon: Award,
    title: 'Quality Ingredients',
    description: 'We source the finest beans and ingredients from sustainable farms',
  },
];

export function About() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4">Why Choose Us</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            More than just a café, we're a gathering place for coffee lovers and friends
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 text-amber-700 rounded-full mb-6">
                <feature.icon size={32} strokeWidth={1.5} />
              </div>
              <h3 className="mb-3">{feature.title}</h3>
              <p className="text-stone-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-stone-50 p-12 rounded-2xl">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="mb-4">Our Story</h3>
            <p className="text-stone-600 mb-4">
              Founded in 2020, The Cozy Cup started as a dream to create a warm, inviting space 
              where people could escape the hustle of everyday life and enjoy exceptional coffee. 
              What began as a small neighborhood café has grown into a beloved community hub.
            </p>
            <p className="text-stone-600">
              Today, we continue to serve our community with the same values that inspired us from 
              the beginning: quality, warmth, and connection. Every cup tells a story, and we're 
              honored to be part of yours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
