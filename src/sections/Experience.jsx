
const experiences = [
  {
    title: "AI/ML Engineer",
    company: "Axis Careers",
    duration: "Aug 2026 – Present",
    current: true,

    points: [
      "Developed an LLM-powered technical assessment system supporting 5 technical domains and 3 difficulty levels for personalized candidate interview preparation.",

      "Implemented structured prompt engineering and JSON output validation to generate customized assessments containing 20–30 technical questions per session.",

      "Developed REST APIs, automated scoring, and topic-wise performance analytics to identify technical knowledge gaps and recommend targeted preparation topics.",

      "Conducted hands-on AI/ML training, technical assessments, mock interviews, and practical project guidance for candidates targeting AI/ML and Data Science roles.",

      "Designed domain-specific assessment workflows incorporating difficulty-based question generation, structured evaluation criteria, and personalized candidate feedback.",
    ],

    tech: [
      "Python",
      "LLMs",
      "Ollama",
      "FastAPI",
      "Pydantic",
      "SQLite",
      "Pandas",
    ],
  },

  {
    title: "AI/ML Intern",
    company: "bEdge Tech Services",
    duration: "Feb 2026 – Aug 2026",
    current: false,

    points: [
      "Developed an AI-powered interview preparation system for the staffing and recruitment domain, generating 30–50 personalized interview questions and answers based on candidate resumes and job descriptions.",

      "Implemented document processing pipelines supporting PDF and DOCX formats, including text extraction, preprocessing, chunking, and technical skill identification.",

      "Built a Retrieval-Augmented Generation (RAG) pipeline using LangChain, FAISS, and transformer-based embeddings to retrieve relevant technical context for personalized content generation.",

      "Integrated LLMs with structured prompt engineering to generate interview preparation content across four categories: technical, resume-based, project-based, and scenario-based questions.",

      "Developed REST APIs using FastAPI, automated Word document generation, and collaborated with the frontend team to integrate the AI pipeline into a candidate-facing web application.",
    ],

    tech: [
      "Python",
      "LangChain",
      "RAG",
      "LLMs",
      "FAISS",
      "Sentence Transformers",
      "FastAPI",
      "PyMuPDF",
      "python-docx",
      "Git",
    ],
  },
]


const additionalExperiences = [
  {
    title: "Research & Teaching Assistant",
    company: "Pandit Deendayal Energy University (PDEU)",
    duration: "",

    points: [
      "Assisted AI/ML laboratory sessions and provided hands-on guidance to students in Python, Machine Learning, and Deep Learning.",

      "Supported faculty members with grading, technical assessments, academic project mentoring, and research activities.",
    ],

    tech: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "Technical Mentoring",
    ],
  },

  {
    title: "Machine Learning Intern",
    company: "Maxgen Technologies Pvt. Ltd.",
    duration: "Feb 2023 – Apr 2023",

    points: [
      "Built a Skin Disease Detection model using deep learning and OpenCV.",

      "Gained practical experience with image preprocessing, model training, and machine learning frameworks.",
    ],

    tech: [
      "Python",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "OpenCV",
      "Pandas",
      "Google Colab",
    ],
  },

  {
    title: "Data Science & ML Intern",
    company: "BrainyBeam Technologies Pvt. Ltd.",
    duration: "Jun 2022 – Jul 2022",

    points: [
      "Developed a recommendation system using sentiment analysis.",

      "Applied natural language processing, exploratory data analysis, and model tuning on Kaggle datasets.",
    ],

    tech: [
      "Python",
      "Pandas",
      "NLTK",
      "NLP",
      "Jupyter Notebook",
    ],
  },
]


function ExperienceCard({ exp }) {
  return (
    <div
      className="bg-[#111827] border border-gray-800 rounded-3xl p-6 md:p-8 hover:border-cyan-400 transition duration-300"
    >

      {/* Position and Duration */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-2">

        <div className="flex flex-wrap items-center gap-3">

          <h3 className="text-2xl font-bold">
            {exp.title}
          </h3>

          {exp.current && (
            <span className="bg-green-400/10 text-green-400 border border-green-400/20 px-3 py-1 rounded-full text-xs font-medium">
              Current Role
            </span>
          )}

        </div>

        {exp.duration && (
          <p className="text-gray-400 text-sm md:text-base shrink-0">
            {exp.duration}
          </p>
        )}

      </div>

      {/* Company Name */}
      <p className="text-cyan-400 text-lg font-medium mb-6">
        {exp.company}
      </p>

      {/* Divider */}
      <div className="border-t border-gray-800 mb-6"></div>

      {/* Responsibilities */}
      <ul className="space-y-4 text-gray-300 leading-relaxed list-disc pl-5">

        {exp.points.map((point, index) => (
          <li key={index} className="pl-1">
            {point}
          </li>
        ))}

      </ul>

      {/* Technologies */}
      {exp.tech && exp.tech.length > 0 && (
        <div className="mt-8">

          <h4 className="text-gray-400 text-sm font-semibold mb-4">
            Technologies
          </h4>

          <div className="flex flex-wrap gap-3">

            {exp.tech.map((item) => (
              <span
                key={item}
                className="bg-cyan-400/10 text-cyan-400 px-4 py-2 rounded-lg text-sm font-medium hover:bg-cyan-400 hover:text-black transition duration-300"
              >
                {item}
              </span>
            ))}

          </div>

        </div>
      )}

    </div>
  )
}


function Experience() {
  return (
    <section
      id="experience"
      className="bg-black text-white py-24"
    >

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-cyan-400">
          Professional Experience
        </h2>

        {/* Professional Experience Cards */}
        <div className="space-y-8">

          {experiences.map((exp) => (
            <ExperienceCard
              key={exp.company}
              exp={exp}
            />
          ))}

        </div>

        {/* Additional Experience */}
        <h3 className="text-3xl font-bold text-cyan-400 mt-16 mb-8">
          Additional Experience
        </h3>

        <div className="space-y-8">

          {additionalExperiences.map((exp) => (
            <ExperienceCard
              key={exp.company}
              exp={exp}
            />
          ))}

        </div>

      </div>

    </section>
  )
}

export default Experience
