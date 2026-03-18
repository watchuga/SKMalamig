"use client";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#355872] via-[#7AAACE] to-[#9CD5FF] text-white p-8">
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="mb-10 animate-fade-in">
          <h1 className="text-5xl font-extrabold mb-2">Ralph John R. Juliano</h1>
          <p className="text-[#EAF6FF] text-lg">
            Aspiring Data Analyst | Business Analytics
          </p>
        </div>

        {/* ABOUT */}
        <section className="mb-8 p-6 rounded-2xl bg-white/10 backdrop-blur shadow-lg hover:scale-[1.02] transition animate-slide-up">
          <h2 className="text-xl font-semibold mb-2">About Me</h2>
          <p className="text-white/90">
            I transform raw data into meaningful insights using Power BI, SQL, and R.
          </p>
        </section>

        {/* SKILLS */}
        <section className="mb-8 p-6 rounded-2xl bg-white/10 backdrop-blur shadow-lg animate-slide-up delay-100">
          <h2 className="text-xl font-semibold mb-4">Skills</h2>
          <div className="grid grid-cols-2 gap-3">
            {["Data Analysis","Power BI","SQL","R Programming","Data Visualization","Excel"].map((skill, i) => (
              <div
                key={i}
                className="bg-white/20 p-2 rounded-lg text-center text-sm hover:bg-white/30 transition hover:-translate-y-1"
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* PROJECT 1 */}
        <section className="mb-8 p-6 rounded-2xl bg-white/10 backdrop-blur shadow-lg animate-slide-up delay-200">
          <h2 className="text-xl font-semibold mb-2">
            Student Career Trajectory Analysis
          </h2>
          <p className="text-white/80 text-sm mb-3">
            Analyzes how academic subjects influence career paths.
          </p>

          <img src="/project1.png" className="w-full max-h-72 object-cover rounded-xl shadow-md hover:scale-[1.02] transition" />
        </section>

        {/* PROJECT 2 */}
        <section className="mb-8 p-6 rounded-2xl bg-white/10 backdrop-blur shadow-lg animate-slide-up delay-300">
          <h2 className="text-xl font-semibold mb-2">
            Social Media Analytics Dashboard
          </h2>
          <p className="text-white/80 text-sm mb-3">
            Tracks engagement like names and number of players.
          </p>

          <img src="/project2.png" className="w-full max-h-72 object-cover rounded-xl shadow-md hover:scale-[1.02] transition" />
        </section>

        {/* PROJECT 3 */}
        <section className="mb-8 p-6 rounded-2xl bg-white/10 backdrop-blur shadow-lg animate-slide-up delay-500">
          <h2 className="text-xl font-semibold mb-2">
            Power BI Dashboards
          </h2>
          <p className="text-white/80 text-sm mb-4">
            Interactive dashboards for data insights and reporting.
          </p>

          {/* SMALL GRID IMAGES */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <img src="/flavor_sales.png" className="w-full h-40 object-cover rounded-lg shadow hover:scale-105 transition" />
            <img src="/daily_sales.png" className="w-full h-40 object-cover rounded-lg shadow hover:scale-105 transition" />
            <img src="/size_sales.png" className="w-full h-40 object-cover rounded-lg shadow hover:scale-105 transition" />
          </div>
        </section>

        {/* CONTACT */}
        <section className="p-6 rounded-2xl bg-white/10 backdrop-blur shadow-lg animate-slide-up delay-700">
          <h2 className="text-xl font-semibold mb-2">Contact</h2>
          <p>Email: julianoralphjohn@gmail.com</p>
          <p>Phone: 09663084243</p>
        </section>

      </div>

      {/* ANIMATIONS */}
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 1s ease-in-out;
        }

        .animate-slide-up {
          animation: slideUp 0.8s ease forwards;
          opacity: 0;
        }

        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-700 { animation-delay: 0.7s; }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}