import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Aarav Mehta",
      role: "Interior Designer",
      image: "/testimonialplantstore1.jpg",
      message:
        "The plants arrived in perfect condition and instantly elevated my living space.",
      rating: 5,
    },
    {
      id: 2,
      name: "Neha Sharma",
      role: "Homeowner",
      image: "/testimonialplantstore2.jpg",
      message:
        "Beautiful plants, quick delivery, and amazing customer support. Highly recommended!",
      rating: 4,
    },
    {
      id: 3,
      name: "Rohan Verma",
      role: "Plant Enthusiast",
      image: "/testimonialplantstore3.jpg",
      message:
        "PlantStore has the best quality indoor plants I’ve ever ordered online.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-green-800">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-gray-600">
            Real stories from people who transformed their homes with PlantStore.
          </p>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-soft p-6 drop-shadow-lg"
              >
                {/* Testimonial Message */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  “{item.message}”
                </p>

                {/* Star Ratings */}
                <div className="flex mt-4 justify-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < item.rating ? "text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>

                {/* Reviewer Info */}
                <div className="mt-6 flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover"
                    loading="lazy"
                  />

                  <div>
                    <h4 className="font-semibold text-dark">{item.name}</h4>
                    <p className="text-xs text-gray-500">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
