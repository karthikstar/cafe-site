import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

const menuCategories = [
  {
    title: 'Coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwxfHx8fDE3NjY1MTUwNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    items: [
      { name: 'Espresso', price: '$3.50' },
      { name: 'Cappuccino', price: '$4.50' },
      { name: 'Latte', price: '$4.75' },
      { name: 'Americano', price: '$3.75' },
      { name: 'Mocha', price: '$5.25' },
      { name: 'Cold Brew', price: '$4.50' },
    ],
  },
  {
    title: 'Pastries',
    image: 'https://images.unsplash.com/photo-1737700089128-cbbb2dc71631?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHBhc3RyaWVzJTIwYmFrZXJ5fGVufDF8fHx8MTc2NjQ5MjkxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    items: [
      { name: 'Croissant', price: '$3.25' },
      { name: 'Chocolate Muffin', price: '$3.50' },
      { name: 'Blueberry Scone', price: '$3.75' },
      { name: 'Cinnamon Roll', price: '$4.25' },
      { name: 'Banana Bread', price: '$3.50' },
      { name: 'Almond Cookie', price: '$2.75' },
    ],
  },
];

export function Menu() {
  return (
    <section className="py-20 px-4 bg-stone-50" id="menu">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4">Our Menu</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Carefully crafted beverages and freshly baked treats made with love every day
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {menuCategories.map((category) => (
            <Card key={category.title} className="overflow-hidden">
              <div className="h-64 overflow-hidden">
                <ImageWithFallback
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="mb-6">{category.title}</h3>
                <div className="space-y-4">
                  {category.items.map((item) => (
                    <div key={item.name} className="flex justify-between items-center">
                      <span className="text-stone-700">{item.name}</span>
                      <span className="text-amber-700">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
