
const skillCategories = [
  {
    title: "Programming & Databases",

    skills: [
      "Python",
      "SQL",
      "SQLite",
    ],
  },

  {
    title: "Generative AI & LLMs",

    skills: [
      "Generative AI",
      "LLMs",
      "RAG",
      "LangChain",
      "Ollama",
      "Prompt Engineering",
      "Structured Output Generation",
    ],
  },

  {
    title: "Information Retrieval",

    skills: [
      "FAISS",
      "BM25",
      "Sentence Transformers",
      "Vector Embeddings",
      "Semantic Search",
      "Hybrid Search",
      "Cross-Encoder Reranking",
    ],
  },

  {
    title: "Machine Learning & Deep Learning",

    skills: [
      "Machine Learning",
      "Deep Learning",
      "Scikit-learn",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "XGBoost",
      "ANN",
      "CNN",
      "Transfer Learning",
    ],
  },

  {
    title: "Backend & Deployment",

    skills: [
      "FastAPI",
      "REST APIs",
      "Pydantic",
      "React",
      "Docker",
      "Git",
      "GitHub",
      "Streamlit",
    ],
  },

  {
    title: "Data & Document Processing",

    skills: [
      "Pandas",
      "NumPy",
      "PyMuPDF",
      "PyPDF",
      "python-docx",
      "OpenCV",
      "Computer Vision",
      "Feature Engineering",
    ],
  },

  {
    title: "Optimization & Visualization",

    skills: [
      "Differential Evolution",
      "Hyperparameter Tuning",
      "Model Evaluation",
      "Matplotlib",
      "Seaborn",
    ],
  },
]

function Skills() {
  return (
    <section
      id="skills"
      className="bg-black text-white py-24"
    >

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-14 text-cyan-400">
          Technical Skills
        </h2>

        {/* Categories */}
        <div className="grid md:grid-cols-2 gap-8">

          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className={`bg-[#111827] border border-gray-800 rounded-3xl p-6 md:p-8 hover:border-cyan-400 transition duration-300 ${
                skillCategories.length % 2 !== 0 &&
                index === skillCategories.length - 1
                  ? "md:col-span-2"
                  : ""
              }`}
            >

              {/* Category Title */}
              <h3 className="text-2xl font-bold mb-6 text-white">
                {category.title}
              </h3>

              {/* Skills */}
              <div className="flex flex-wrap gap-3 md:gap-4">

                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-cyan-400/10 text-cyan-400 px-4 py-2 rounded-xl text-sm font-medium hover:bg-cyan-400 hover:text-black transition duration-300"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Skills
