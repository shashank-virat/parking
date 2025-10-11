import Footer from "@/components/footer";
import SearchComponent from "@/components/search-component";
import {
  CheckCircle,
  Smartphone,
  Clock,
  MapPin,
  ArrowRight,
  LayoutDashboard,
  PhoneCall,
} from "lucide-react";

export default function Home() {
  return (
    <main className="w-full overflow-hidden">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-purple-600 to-blue-600 py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-10">
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Stress-Free Parking
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-400">
                Made Simple
              </span>
            </h1>

            <div className="bg-white/90 p-6 rounded-2xl shadow-xl">
              <SearchComponent />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/10 to-transparent" />
      </div>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-16">
            How It Works in 3 Simple Steps
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: MapPin,
                title: "Enter Destination",
                desc: "Search by address or current location",
              },
              {
                icon: Clock,
                title: "Choose Time",
                desc: "Select arrival and departure times",
              },
              {
                icon: CheckCircle,
                title: "Book & Park",
                desc: "Reserve your spot instantly",
              },
            ].map((step, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center mb-6">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <span className="text-gray-500 mr-2">
                        Step {index + 1}
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">
                Never Circle the Block Again
              </h2>
              <p className="text-xl text-gray-300">
                Real-time availability and smart recommendations help you find
                parking faster
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/10 p-6 rounded-xl">
                  <p className="text-3xl font-bold text-yellow-400">95%</p>
                  <p className="text-gray-300">Success Rate</p>
                </div>
                <div className="bg-white/10 p-6 rounded-xl">
                  <p className="text-3xl font-bold text-green-400">24/7</p>
                  <p className="text-gray-300">Availability</p>
                </div>
              </div>
            </div>
            <div className="bg-white/10 p-10 rounded-3xl flex flex-col items-center justify-center text-center shadow-xl">
              <LayoutDashboard className="w-16 h-16 text-purple-300 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Live Dashboard</h3>
              <p className="text-gray-300">
                Track bookings and availability in real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Experience */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <Smartphone className="w-24 h-24 text-purple-600 mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Seamless Mobile Experience
              </h2>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  Real-time availability updates
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  Instant booking confirmation
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  Digital parking pass integration
                </li>
              </ul>
            </div>
            <div className="flex-1 bg-purple-50 p-8 rounded-2xl text-center shadow-lg">
              <PhoneCall className="w-12 h-12 text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Stay Connected
              </h3>
              <p className="text-gray-600">
                Our mobile app will be comingsoon booking and support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
