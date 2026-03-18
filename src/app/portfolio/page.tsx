export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#355872] text-white p-8">
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <h1 className="text-4xl font-bold mb-2">Hazel</h1>
        <p className="text-[#9CD5FF] mb-6">
          Aspiring Data Analyst | Business Analytics
        </p>

        {/* ABOUT */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">About Me</h2>
          <p className="text-gray-200">
            I am an Information Technology student specializing in Business Analytics.
            I transform raw data into meaningful insights using Power BI, SQL, and R.
          </p>
        </section>

        {/* SKILLS */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">Skills</h2>
          <ul className="grid grid-cols-2 gap-2 text-gray-200">
            <li>Data Analysis</li>
            <li>Power BI</li>
            <li>SQL (MySQL)</li>
            <li>R Programming</li>
            <li>Data Visualization</li>
            <li>Excel</li>
          </ul>
        </section>

        {/* PROJECT 1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">
            Student Career Trajectory Analysis
          </h2>
          <p className="text-gray-200 mb-4">
            A system that analyzes how academic subjects influence career paths.
          </p>

          {/* SCREENSHOT PLACEHOLDER */}
          <div className="w-full h-64 bg-[#7AAACE] flex items-center justify-center text-black">
            ADD SCREENSHOT HERE
          </div>
        </section>

        {/* PROJECT 2 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">
            Social Media Analytics Dashboard
          </h2>
          <p className="text-gray-200 mb-4">
            Tracks user engagement such as likes, comments, and interactions.
          </p>

          {/* SCREENSHOT PLACEHOLDER */}
          <div className="w-full h-64 bg-[#7AAACE] flex items-center justify-center text-black">
            ADD SCREENSHOT HERE
          </div>
        </section>

        {/* PROJECT 3 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">
            Power BI Dashboards
          </h2>
          <p className="text-gray-200 mb-4">
            Interactive dashboards for data insights and reporting.
          </p>

          {/* SCREENSHOT PLACEHOLDER */}
          <div className="w-full h-64 bg-[#7AAACE] flex items-center justify-center text-black">
            ADD SCREENSHOT HERE
          </div>
        </section>

        {/* CONTACT */}
        <section>
          <h2 className="text-2xl font-semibold mb-2">Contact</h2>
          <p>Email: your-email@example.com</p>
          <p>GitHub: your-github-link</p>
          <p>LinkedIn: your-linkedin-link</p>
        </section>

      </div>
    </div>
  );
}