import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#0D5C3D] to-[#107A52] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Your Mental Health Matters
          </h1>
          <p className="text-xl md:text-2xl opacity-90 mb-8 max-w-2xl mx-auto">
            Saathi means companion. We are here for Nepali workers abroad — 
            providing mental health support you can trust.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/doctors" className="bg-white text-[#0D5C3D] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all">
              Book a Consultation
            </Link>
            <Link href="/waitlist" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-[#0D5C3D] transition-all">
              Join Waitlist
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-[#0D5C3D] mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0D5C3D]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-[#0D5C3D]">1</span>
              </div>
              <h3 className="font-semibold mb-2">Choose Your Doctor</h3>
              <p className="text-gray-600 text-sm">Browse our specialists and find the right match for your needs</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0D5C3D]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-[#0D5C3D]">2</span>
              </div>
              <h3 className="font-semibold mb-2">Pick a Time Slot</h3>
              <p className="text-gray-600 text-sm">Select a convenient time that works with your schedule</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0D5C3D]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-[#0D5C3D]">3</span>
              </div>
              <h3 className="font-semibold mb-2">Get Consultation</h3>
              <p className="text-gray-600 text-sm">Connect via WhatsApp from anywhere in the Gulf</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Saathi */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-[#0D5C3D] mb-12">Why Saathi?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-6">
              <h3 className="font-semibold text-lg mb-2 text-[#0D5C3D]">🗣️ Nepali-Speaking</h3>
              <p className="text-gray-600">Consult in your language. We understand your cultural context.</p>
            </div>
            <div className="card p-6">
              <h3 className="font-semibold text-lg mb-2 text-[#0D5C3D]">📱 WhatsApp First</h3>
              <p className="text-gray-600">No complicated apps. Everything through WhatsApp you already use.</p>
            </div>
            <div className="card p-6">
              <h3 className="font-semibold text-lg mb-2 text-[#0D5C3D]">🔒 Confidential</h3>
              <p className="text-gray-600">Your privacy matters. All consultations are completely private.</p>
            </div>
            <div className="card p-6">
              <h3 className="font-semibold text-lg mb-2 text-[#0D5C3D]">💚 Affordable</h3>
              <p className="text-gray-600">Quality mental health support at prices that work for everyone.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center">
        <h2 className="text-2xl font-bold text-[#0D5C3D] mb-4">Ready to Take the First Step?</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Your mental health is just as important as your physical health. 
          Book a consultation today.
        </p>
        <Link href="/doctors" className="btn-primary inline-block">
          Book Now
        </Link>
      </section>
    </main>
  );
}
