import { MapPin, Clock, Phone, Mail } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Location',
    details: ['123 Coffee Street', 'Downtown District', 'City, ST 12345'],
  },
  {
    icon: Clock,
    title: 'Hours',
    details: ['Monday - Friday: 7am - 8pm', 'Saturday - Sunday: 8am - 9pm'],
  },
  {
    icon: Phone,
    title: 'Phone',
    details: ['(555) 123-4567'],
  },
  {
    icon: Mail,
    title: 'Email',
    details: ['hello@cozycup.com'],
  },
];

export function Contact() {
  return (
    <section className="py-20 px-4 bg-stone-900 text-white" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4">Visit Us</h2>
          <p className="text-stone-400 max-w-2xl mx-auto">
            Stop by for a coffee, stay for the atmosphere. We can't wait to see you!
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactInfo.map((info) => (
            <div key={info.title} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-600 rounded-full mb-4">
                <info.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="mb-3">{info.title}</h3>
              {info.details.map((detail, index) => (
                <p key={index} className="text-stone-400">
                  {detail}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center border-t border-stone-800 pt-8">
          <p className="text-stone-500">
            © 2024 The Cozy Cup. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
