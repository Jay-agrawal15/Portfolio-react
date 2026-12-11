
function About() {
  return (
    <section
      id="about"
      className="bg-black text-white py-24"
    >

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-cyan-400">
          About Me
        </h2>

        {/* About Card */}
        <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 md:p-10">

          {/* Professional Introduction */}
          <div className="space-y-6 mb-12">

            <p className="text-gray-300 text-lg leading-relaxed">
              I'm an AI/ML Engineer with hands-on experience in developing
              Generative AI applications, Retrieval-Augmented Generation (RAG)
              pipelines, Large Language Model (LLM)-powered systems, and
              machine learning solutions. My technical expertise spans document
              processing, semantic retrieval, prompt engineering, deep learning,
              and backend development, with a focus on building intelligent
              applications that address real-world business and technical challenges.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              Currently, I work as an AI/ML Engineer at Axis Careers, where
              my work involves LLM-powered technical assessment systems,
              personalized interview preparation, automated evaluation,
              and performance analytics. Alongside AI application development,
              I conduct technical training, mock interviews, and practical
              project guidance for candidates pursuing careers in Artificial
              Intelligence, Machine Learning, and Data Science.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              Previously, at bEdge Tech Services, I worked on AI-powered
              solutions for the staffing and recruitment domain. My experience
              included developing document processing pipelines, implementing
              RAG-based retrieval systems, integrating Large Language Models,
              designing structured prompts, and developing REST APIs for
              personalized interview preparation. This experience strengthened
              my understanding of end-to-end AI application development,
              from processing unstructured documents to generating
              context-aware and structured outputs.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              During my Master's in Artificial Intelligence at Pandit
              Deendayal Energy University, I completed a year-long research
              project titled "AI-Assisted Design Discovery in Nanophotonics."
              The research focused on solving an inverse design problem for
              Distributed Bragg Reflectors (DBRs) using deep neural networks
              and Differential Evolution. Working with a dataset of 120,000
              structures, I developed and evaluated surrogate models capable
              of reducing spectral response evaluation time from approximately
              one minute to milliseconds. My research experience also includes
              computer vision-based plant disease detection, with a publication
              in IEEE Xplore.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              Beyond my professional and research experience, I have developed
              projects involving intelligent document querying, hybrid
              retrieval, cross-encoder reranking, predictive analytics,
              and image classification. These projects have strengthened my
              practical expertise in Python, LangChain, FAISS, Ollama,
              TensorFlow, Scikit-learn, FastAPI, React, and Docker, covering
              different stages of the AI development lifecycle.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              I enjoy bridging the gap between AI research and practical
              engineering by transforming complex machine learning concepts
              into efficient and reliable applications. My professional
              interests include Generative AI, advanced retrieval systems,
              LLM-powered applications, intelligent automation, and AI
              deployment. I am continuously expanding my technical expertise
              to build impactful, scalable, and data-driven solutions.
            </p>

          </div>

          {/* Education Section */}
          <h3 className="text-3xl font-bold text-cyan-400 mb-6">
            Education
          </h3>

          {/* MTech */}
          <div className="mb-10">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-2">

              <h4 className="text-2xl font-semibold">
                Master of Technology – Artificial Intelligence
              </h4>

              {/* Degree Certificate */}
              <a
                href="/M.tech degree.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block self-start md:self-auto shrink-0 border border-cyan-400 text-cyan-400 px-5 py-2 rounded-xl hover:bg-cyan-400 hover:text-black transition text-sm"
              >
                View Certificate
              </a>

            </div>

            <a
              href="https://pdeu.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-red-300 transition"
            >
              Pandit Deendayal Energy University, Gandhinagar
            </a>

            <p className="text-gray-400 mb-2">
              ● June 2025
            </p>

            <p className="text-gray-300 mb-4">
              ● CGPA: 8.32
            </p>

            <p className="text-gray-400 leading-relaxed">
              Relevant Coursework: Neural Networks, Pattern Recognition,
              Machine Learning, OpenCV, Time Series Analysis
            </p>

          </div>

          {/* BE */}
          <div className="mb-10">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-2">

              <h4 className="text-2xl font-semibold">
                Bachelor of Engineering – Computer Engineering
              </h4>

              {/* Degree Certificate */}
              <a
                href="/B.tech degree.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block self-start md:self-auto shrink-0 border border-cyan-400 text-cyan-400 px-5 py-2 rounded-xl hover:bg-cyan-400 hover:text-black transition text-sm"
              >
                View Certificate
              </a>

            </div>

            <a
              href="https://seti.sal.edu.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-red-300 transition"
            >
              Sal Engineering and Technical Institute, GTU
            </a>

            <p className="text-gray-400 mb-2">
              ● July 2023
            </p>

            <p className="text-gray-300">
              ● CGPA: 7.59
            </p>

          </div>

          {/* Resume Button */}
          <a
            href="/Jay Agrawal resume.pdf"
            download
            className="inline-block mt-4 bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold hover:bg-cyan-300 transition"
          >
            📄 Download My Resume
          </a>

        </div>

      </div>

    </section>
  )
}

export default About
