
const projects = [
  {
    title: "AI Tech Knowledge Assistant (RAG)",
    featured: true,

    description:
      "An end-to-end Retrieval-Augmented Generation application designed for intelligent document querying and context-aware response generation across technical knowledge sources.",

    metrics: [
      {
        value: "15–20",
        label: "PDF Documents",
      },
      {
        value: "384",
        label: "Embedding Dimensions",
      },
      {
        value: "~6.5s",
        label: "Observed Response Time",
      },
    ],

    points: [
      "Implemented document ingestion, recursive text chunking, and transformer-based vector embeddings with FAISS indexing for efficient semantic retrieval.",

      "Designed a hybrid retrieval pipeline combining FAISS semantic search and BM25 keyword-based retrieval with Cross-Encoder reranking.",

      "Integrated Ollama-based Large Language Models with contextual prompt engineering, response guardrails, source attribution, and heuristic confidence estimation.",

      "Developed a FastAPI backend and React-based conversational interface featuring chat history, source references, and response latency tracking.",

      "Containerized the backend using Docker to support consistent application execution across environments.",
    ],

    tech: [
      "Python",
      "LangChain",
      "FAISS",
      "BM25",
      "Sentence Transformers",
      "Cross-Encoder",
      "Ollama",
      "FastAPI",
      "React",
      "Docker",
    ],

    github:
      "https://github.com/Jay-agrawal15/Fullstack-Rag-Ai-assistant",
  },

  {
    title: "House Price Prediction",
    featured: false,

    description:
      "A machine learning-based regression system for predicting residential property prices using housing features, exploratory data analysis, and optimized regression models.",

    metrics: [
      {
        value: "0.82",
        label: "Test R² Score",
      },
    ],

    points: [
      "Performed exploratory data analysis and data preprocessing to identify important housing features.",

      "Applied feature engineering and evaluated multiple regression models to identify a suitable prediction approach.",

      "Implemented XGBoost regression with hyperparameter optimization, achieving an R² score of 0.82 on the test dataset.",
    ],

    tech: [
      "Python",
      "Scikit-learn",
      "XGBoost",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
    ],

    github:
      "https://github.com/Jay-agrawal15/House-price-prediction",
  },

  {
    title: "Fruit Classification (Fresh vs Rotten)",
    featured: false,

    description:
      "A deep learning-based computer vision application for classifying fresh and rotten fruits using transfer learning and image preprocessing techniques.",

    metrics: [
      {
        value: "97%",
        label: "Validation Accuracy",
      },
    ],

    points: [
      "Collected and preprocessed an image dataset of fresh and rotten fruits for deep learning-based image classification.",

      "Applied data augmentation techniques to increase training data diversity and support model generalization.",

      "Implemented InceptionV3 with transfer learning, achieving 97% classification accuracy on the validation dataset.",
    ],

    tech: [
      "Python",
      "TensorFlow",
      "Keras",
      "InceptionV3",
      "OpenCV",
      "NumPy",
      "Pandas",
      "Google Colab",
      "Transfer Learning",
    ],

    github: "",
  },

  {
    title: "Customer Churn Prediction",
    featured: false,

    description:
      "An Artificial Neural Network-based classification system for predicting customer churn through a machine learning pipeline and an interactive prediction interface.",

    metrics: [],

    points: [
      "Implemented a data preprocessing pipeline to prepare customer information for classification.",

      "Developed an Artificial Neural Network to predict customer churn based on input features.",

      "Built an interactive prediction interface using Streamlit.",
    ],

    tech: [
      "Python",
      "TensorFlow",
      "ANN",
      "Streamlit",
    ],

    github:
      "https://github.com/Jay-agrawal15/Customer-Churn-Prediction",
  },
]


function Projects() {
  return (
    <section
      id="projects"
      className="bg-black text-white py-24"
    >

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-cyan-400">
          Technical Projects
        </h2>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`bg-[#111827] border rounded-3xl p-6 md:p-8 flex flex-col hover:border-cyan-400 transition duration-300 ${
                project.featured
                  ? "md:col-span-2 border-cyan-400/30"
                  : "border-gray-800"
              } ${
                !project.featured &&
                projects.length % 2 === 0 &&
                index === projects.length - 1
                  ? "md:col-span-2"
                  : ""
              }`}
            >

              {/* Featured Project Label */}
              {project.featured && (
                <div className="mb-4">
                  <span className="inline-block bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 px-4 py-2 rounded-full text-xs font-semibold tracking-wider">
                    ★ FEATURED PROJECT
                  </span>
                </div>
              )}

              {/* Project Title */}
              <h3
                className={`font-bold mb-4 ${
                  project.featured
                    ? "text-2xl md:text-3xl"
                    : "text-2xl"
                }`}
              >
                {project.title}
              </h3>

              {/* Project Description */}
              <p className="text-gray-400 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Project Metrics */}
              {project.metrics.length > 0 && (
                <div
                  className={`grid gap-4 mb-8 ${
                    project.featured
                      ? "grid-cols-1 sm:grid-cols-3"
                      : "grid-cols-1"
                  }`}
                >

                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-black/40 border border-gray-800 rounded-2xl p-5"
                    >

                      <p className="text-3xl font-bold text-cyan-400 mb-2">
                        {metric.value}
                      </p>

                      <p className="text-gray-400 text-sm">
                        {metric.label}
                      </p>

                    </div>
                  ))}

                </div>
              )}

              {/* Key Features */}
              <div className="mb-8">

                <h4 className="text-white font-semibold mb-4">
                  Key Features
                </h4>

                <ul className="space-y-3 text-gray-300 leading-relaxed list-disc pl-5">

                  {project.points.map((point, idx) => (
                    <li key={idx} className="pl-1">
                      {point}
                    </li>
                  ))}

                </ul>

              </div>

              {/* Technologies */}
              <div className="mb-8">

                <h4 className="text-gray-400 text-sm font-semibold mb-4">
                  Technologies
                </h4>

                <div className="flex flex-wrap gap-3">

                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="bg-cyan-400/10 text-cyan-400 px-4 py-2 rounded-lg text-sm hover:bg-cyan-400 hover:text-black transition duration-300"
                    >
                      {item}
                    </span>
                  ))}

                </div>

              </div>

              {/* GitHub Link */}
              {project.github && (
                <div className="mt-auto">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block border border-cyan-400 text-cyan-400 px-5 py-3 rounded-xl font-semibold hover:bg-cyan-400 hover:text-black transition duration-300"
                  >
                    View GitHub →
                  </a>

                </div>
              )}

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Projects
