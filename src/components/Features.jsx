import { Truck, Headphones, ShieldCheck, CreditCard } from "lucide-react"

const features = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Fresh plants delivered safely to your home."
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Expert help whenever you need it."
  },
  {
    icon: ShieldCheck,
    title: "Healthy Plants",
    description: "Inspected and packed with care."
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Multiple options, fully protected checkout."
  }
]

export default function Features() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-6xl mx-auto px-8 text-center">
        {/* Section Title */}
        <h2 className="text-4xl font-semibold text-green-900">
          Why Choose PlantStore
        </h2>
        <p className="mt-4 text-green-900/70 max-w-2xl mx-auto">
          Simple, thoughtful, and delightful plant shopping for modern spaces.
        </p>

        {/* Feature Cards */}
        <div className="mt-16 grid gap-12 sm:grid-cols-1 lg:grid-cols-2">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="relative p-8 rounded-2xl border border-green-900/10
                           shadow-md hover:shadow-lg transition-transform hover:-translate-y-1 bg-white"
              >
                {/* Icon */}
                <div className="w-12 h-12 mb-6 flex items-center justify-center rounded-full bg-green-900/10 text-green-900 mx-auto">
                  <Icon size={24} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-green-900 mb-2">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-green-900/70 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
