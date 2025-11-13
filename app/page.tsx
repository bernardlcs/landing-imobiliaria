import Image from "next/image";
import PanoramaViewer from "@/components/PanoramaViewer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center bg-black text-white">
        <Image
          src="/WhatsApp Image 16.jpeg"
          alt="Home interior"
          fill
          className="object-cover opacity-60"
        />
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-bold mb-4">Find Your Dream Home Today</h1>
          <p className="text-lg mb-8">Luxury properties tailored to your lifestyle</p>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-full font-semibold">
            Explore Properties
          </button>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 px-8 text-center bg-gray-50">
        <h2 className="text-3xl font-semibold mb-6">Who We Are?</h2>
        <p className="max-w-2xl mx-auto text-gray-600 mb-10">
          We are a real estate agency connecting you with the most exclusive properties around the world.
        </p>
        <div className="flex justify-center gap-12">
          <div>
            <h3 className="text-4xl font-bold text-yellow-500">80+</h3>
            <p>Luxury Homes</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-yellow-500">500+</h3>
            <p>Happy Clients</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-yellow-500">2k+</h3>
            <p>Successful Sales</p>
          </div>
        </div>
      </section>

      {/* Property Showcase */}
      <section className="py-20 px-8">
        <h2 className="text-3xl font-semibold text-center mb-12">Property Showcase</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["WhatsApp Image 17.jpeg", "WhatsApp Image 9.jpeg", "WhatsApp Image 11.jpeg"].map((img, i) => (
            <div key={i} className="rounded-2xl overflow-hidden shadow-lg">
              <Image
                src={`/${img}`}
                alt="Property"
                width={500}
                height={300}
                className="object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">Modern Villa</h3>
                <p className="text-gray-500 mb-2">San Francisco, CA</p>
                <p className="text-yellow-600 font-bold">$930,000</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="py-16 px-8 bg-gray-100 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h2 className="text-3xl font-semibold mb-4">About Us</h2>
          <p className="text-gray-600">
            Our mission is to make finding your dream home simple and exciting. 
          </p>
        </div>
        <div className="flex-1">
          <Image
            src="/WhatsApp Image 14.jpeg"
            alt="Our Team"
            width={600}
            height={400}
            className="rounded-2xl object-cover"
          />
        </div>
      </section>
      

      <section className="py-20 px-8 bg-black text-white text-center">
         <h2 className="text-3xl font-semibold mb-8">Explore em 360°</h2>
         <div className="max-w-4xl mx-auto">
         <PanoramaViewer src="/ENTRY HALL.jpg" />
         </div>
      </section>
    </main>
  );
}