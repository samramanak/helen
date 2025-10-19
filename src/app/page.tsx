import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 via-pink-100 to-white text-gray-900 font-sans overflow-x-hidden">
      {/* Header */}
      <header className="text-center py-8 bg-white/30 backdrop-blur-md shadow-lg">
        <h1 className="text-5xl font-bold text-blue-700 drop-shadow-md animate-pulse">
          Helen Keller
        </h1>
        <p className="text-gray-700 mt-2 text-lg italic">
          “The only thing worse than being blind is having sight but no vision.”
        </p>
      </header>

      {/* Home Section */}
      <section id="home" className="text-center py-12 px-6">
        <h2 className="text-3xl font-semibold text-blue-600 mb-4 animate-bounce">
          Home
        </h2>
        <Image
          src="/helen.jpg"
          alt="Helen Keller"
          width={320}
          height={320}
          className="rounded-2xl mx-auto shadow-2xl border-4 border-pink-400 hover:scale-105 transition-transform duration-500"
        />
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-700">
          Helen Keller aik aisi shakhsiat thin jo andhi aur behri hone ke
          bawajood duniya ko umeed aur hosla dene wali ban gayin. Unhone sabit
          kiya ke agar irada mazboot ho to koi bhi rukawat zindagi me raa nahi
          rok sakti.
        </p>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-12 px-6 text-center bg-white/40 backdrop-blur-md shadow-inner rounded-3xl mx-4"
      >
        <h2 className="text-3xl font-semibold text-blue-600 mb-4">
          About Her Journey
        </h2>
        <Image
          src="/te.jpg"
          alt="Helen Keller with Teacher"
          width={320}
          height={220}
          className="rounded-2xl mx-auto shadow-xl border-4 border-blue-300 hover:scale-105 transition-transform duration-500"
        />
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-700">
          Helen Keller ne apni teacher <b>Anne Sullivan</b> ke sath mil kar
          likhna, bolna aur duniya ko samajhna seekha. Unki mehnat ne duniya ko
          bataya ke insani jazba sabse bari taqat hai. Unhone education aur
          equality ke liye kaam kiya.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 px-6 text-center">
        <h2 className="text-3xl font-semibold text-blue-600 mb-4">
          Legacy / Inspiration
        </h2>
        <Image
          src="/hope.jpg"
          alt="Helen Keller Legacy"
          width={320}
          height={220}
          className="rounded-2xl mx-auto shadow-xl border-4 border-pink-300 hover:scale-105 transition-transform duration-500"
        />
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-700">
          Helen Keller ki zindagi duniya ke liye umeed ki misaal hai. Unka kaam
          hamesha yaad rakha jayega — unhone duniya ko dikhaya ke khamoshi aur
          andhera bhi roshni me badla ja sakta hai.
        </p>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-white/40 backdrop-blur-md text-gray-800 text-sm mt-8 shadow-inner">
        “Keep your face to the sunshine and you cannot see a shadow.” — Helen Keller
      </footer>
    </main>
  );
}
