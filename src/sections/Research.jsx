
import qr from "../assets/qr1.png"

const researchMetrics = [
  {
    value: "120,000",
    label: "DBR Structures",
  },
  {
    value: "10,000",
    label: "Independent Test Samples",
  },
  {
    value: "244",
    label: "Spectral Output Dimensions",
  },
  {
    value: "Milliseconds",
    label: "Surrogate Evaluation Time",
  },
]

const nanophotonicsTech = [
  "Python",
  "TensorFlow",
  "Keras",
  "Deep Learning",
  "FNN",
  "DenseNet",
  "ResNet",
  "Differential Evolution",
  "K-Means",
  "NumPy",
  "Scikit-learn",
  "Matplotlib",
]

const leafDocTech = [
  "Python",
  "CNN",
  "Deep Learning",
  "Computer Vision",
  "Image Preprocessing",
  "Image Classification",
]

function Research() {
  return (
    <section
      id="research"
      className="bg-black text-white py-24"
    >

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-cyan-400">
          Research & Publications
        </h2>

        {/* First Research Card */}
        <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 md:p-10 hover:border-cyan-400 transition duration-300">

          {/* Research Title */}
          <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-snug">
            AI-Assisted Design Discovery in Nanophotonics
          </h3>

          {/* University */}
          <p className="text-cyan-400 text-lg font-medium mb-2">
            Pandit Deendayal Energy University, Gandhinagar
          </p>

          {/* Duration */}
          <p className="text-gray-400 mb-6">
            July 2024 – May 2025
          </p>

          {/* Research Overview */}
          <p className="text-gray-400 leading-relaxed mb-8">
            Developed a deep learning-based inverse design framework
            for optimizing Distributed Bragg Reflectors (DBRs) in
            nanophotonic spectral filtering applications. The research
            combines neural network surrogate modeling, intelligent
            data sampling strategies, and evolutionary optimization
            to accelerate computationally expensive optical design
            processes.
          </p>

          {/* Research Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">

            {researchMetrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-black/40 border border-gray-800 rounded-2xl p-5"
              >

                <p className="text-2xl md:text-3xl font-bold text-cyan-400 mb-2">
                  {metric.value}
                </p>

                <p className="text-gray-400 text-sm">
                  {metric.label}
                </p>

              </div>
            ))}

          </div>

          {/* Research Contributions */}
          <h4 className="text-xl font-semibold text-white mb-6">
            Research Contributions
          </h4>

          <ul className="space-y-4 text-gray-300 leading-relaxed list-disc pl-5 mb-10">

            <li className="pl-1">
              Developed a deep learning-based inverse design framework
              for optimizing 8-layer Distributed Bragg Reflector (DBR)
              structures composed of alternating Sb₂S₃ and SiO₂ layers.
            </li>

            <li className="pl-1">
              Worked with a dataset of 120,000 DBR structures, including
              10,000 completely independent test samples for evaluating
              surrogate model generalization.
            </li>

            <li className="pl-1">
              Designed and compared Feedforward Neural Network (FNN),
              DenseNet, and ResNet surrogate architectures to predict
              244-dimensional spectral responses across amorphous
              and crystalline material phases.
            </li>

            <li className="pl-1">
              Evaluated Random and K-Means sampling strategies across
              training dataset sizes of 5,000, 10,000, 20,000, and
              40,000 samples to analyze the impact of data selection
              on surrogate model performance.
            </li>

            <li className="pl-1">
              Reduced spectral response evaluation time from
              approximately one minute to milliseconds using
              trained deep learning-based surrogate models.
            </li>

            <li className="pl-1">
              Integrated neural network surrogate models with
              Differential Evolution to optimize individual layer
              thicknesses by minimizing the mean squared error
              between target and predicted optical spectra.
            </li>

          </ul>

          {/* Research Dissemination */}
          <div className="border-t border-gray-800 pt-8 mb-8">

            <h4 className="text-xl font-semibold text-white mb-5">
              Research Dissemination
            </h4>

            <div className="space-y-4 text-gray-300 leading-relaxed">

              <p>
                <span className="text-cyan-400 font-semibold">
                  Conference Presentation:
                </span>{" "}
                Presented research at ETOT-I, SRM University AP,
                Andhra Pradesh, in January 2025 through a poster
                presentation.
              </p>

              <p>
                <span className="text-cyan-400 font-semibold">
                  Journal Manuscript:
                </span>{" "}
                In preparation for journal submission.
              </p>

            </div>

          </div>

          {/* Technologies */}
          <div className="mb-10">

            <h4 className="text-gray-400 text-sm font-semibold mb-4">
              Technologies & Methodologies
            </h4>

            <div className="flex flex-wrap gap-3">

              {nanophotonicsTech.map((item) => (
                <span
                  key={item}
                  className="bg-cyan-400/10 text-cyan-400 px-4 py-2 rounded-lg text-sm hover:bg-cyan-400 hover:text-black transition duration-300"
                >
                  {item}
                </span>
              ))}

            </div>

          </div>

          {/* Research Documents and QR Code */}
          <div className="border-t border-gray-800 pt-8">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">

              {/* Drive Link */}
              <div>

                <h4 className="text-xl font-semibold mb-3">
                  Research Documents
                </h4>

                <p className="text-gray-400 leading-relaxed mb-5">
                  Access the thesis, research presentation,
                  and supporting research materials.
                </p>

                <a
                  href="https://drive.google.com/drive/folders/1mXKwuL98oAyBrBodBjZwOh4pjtGNaFVg?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border border-cyan-400 text-cyan-400 px-5 py-3 rounded-xl font-semibold hover:bg-cyan-400 hover:text-black transition duration-300"
                >
                  📂 View Thesis & Presentation
                </a>

              </div>

              {/* QR Code */}
              <div className="flex flex-col items-center shrink-0">

                <img
                  src={qr}
                  alt="QR code to access nanophotonics research documents"
                  className="w-40 h-40 md:w-48 md:h-48 object-contain rounded-xl border border-gray-700"
                />

                <p className="text-gray-400 mt-4 text-sm text-center">
                  Scan QR to access documents
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Second Research Card */}
        <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 md:p-10 hover:border-cyan-400 transition duration-300 mt-10">

          {/* Publication Status */}
          <div className="mb-5">

            <span className="inline-block bg-green-400/10 text-green-400 border border-green-400/20 px-4 py-2 rounded-full text-xs font-semibold">
              Published in IEEE Xplore
            </span>

          </div>

          {/* Research Title */}
          <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-snug">
            LeafDoc: Plant Leaf Disease Detection Using AI
          </h3>

          {/* Duration */}
          <p className="text-gray-400 mb-6">
            January 2025 – May 2025
          </p>

          {/* Research Overview */}
          <p className="text-gray-400 leading-relaxed mb-8">
            A computer vision and deep learning-based research
            project focused on detecting plant leaf diseases
            through automated image classification techniques,
            supporting AI-assisted agricultural disease identification.
          </p>

          {/* Research Contributions */}
          <h4 className="text-xl font-semibold mb-5">
            Research Contributions
          </h4>

          <ul className="space-y-4 text-gray-300 leading-relaxed list-disc pl-5 mb-8">

            <li className="pl-1">
              Developed CNN-based image classification models
              for plant leaf disease detection.
            </li>

            <li className="pl-1">
              Performed dataset preparation, image preprocessing,
              and deep learning model training.
            </li>

            <li className="pl-1">
              Published research in IEEE Xplore through the
              AISTS 2025 Conference.
            </li>

          </ul>

          {/* Publication Details */}
          <div className="bg-black/40 border border-gray-800 rounded-2xl p-5 md:p-6 mb-8">

            <h4 className="text-lg font-semibold text-white mb-4">
              Publication Details
            </h4>

            <p className="text-gray-300 mb-3">
              <span className="text-cyan-400 font-semibold">
                Publisher:
              </span>{" "}
              IEEE Xplore
            </p>

            <p className="text-gray-300 mb-3">
              <span className="text-cyan-400 font-semibold">
                Conference:
              </span>{" "}
              AISTS 2025
            </p>

            <p className="text-gray-300">

              <span className="text-cyan-400 font-semibold">
                DOI:
              </span>

              <a
                href="https://doi.org/10.1109/AISTS66100.2025.11233219"
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-2 break-all text-gray-300 hover:text-cyan-400 transition"
              >
                10.1109/AISTS66100.2025.11233219
              </a>

            </p>

          </div>

          {/* Technologies */}
          <div className="mb-8">

            <h4 className="text-gray-400 text-sm font-semibold mb-4">
              Technologies & Methodologies
            </h4>

            <div className="flex flex-wrap gap-3">

              {leafDocTech.map((item) => (
                <span
                  key={item}
                  className="bg-cyan-400/10 text-cyan-400 px-4 py-2 rounded-lg text-sm hover:bg-cyan-400 hover:text-black transition duration-300"
                >
                  {item}
                </span>
              ))}

            </div>

          </div>

          {/* Publication Link */}
          <a
            href="https://doi.org/10.1109/AISTS66100.2025.11233219"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-cyan-400 text-cyan-400 px-5 py-3 rounded-xl font-semibold hover:bg-cyan-400 hover:text-black transition duration-300"
          >
            📄 View IEEE Publication
          </a>

        </div>

      </div>

    </section>
  )
}

export default Research
