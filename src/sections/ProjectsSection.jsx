import { useRef, useEffect } from "react";

const projects = [
  {
    title: "S.T.R.A.N.G.E. - Autonomous Desktop Agent",
    stack: "Node.js • C# • Local LLM/VLM • Win32/UIA",
    description:
      "Local-first Windows autonomous desktop assistant combining Ollama LLMs/VLMs with a native C# Win32, UI Automation, and WinRT OCR engine for batched multi-step UI execution.",
    github: "https://github.com/Mayankrana11/S.T.R.A.N.G.E",
  },

  {
    title: "IC (I See) Anomaly Detector",
    stack: "LocalLLM • Computer Vision • Js • Python",
    description:
    "Advanced anomaly detection platform with intelligent monitoring pipelines and immersive visual analytics.",
    github: "https://github.com/Mayankrana11/IC-ANOMALY_DETECTOR.git",
    live: "https://sentry-vision.netlify.app/",
  },

  {
    title: "SwiftRide - Ride Hailing Management System",
    stack: "React • Node.js • PostgreSQL",
    description:
    "Full-stack ride hailing ecosystem featuring account management, booking flows and scalable backend services.",
    github: "https://github.com/Mayankrana11/DBMS-project.git",
    live: "https://ride-management.netlify.app/",
  },
  {
    title: "V-Morph - Real-Time AI Voice Changer",
    stack: "C++20 • ONNX Runtime • WASAPI • DSP",
    description:
      "Ultra-low-latency (<30ms) real-time offline AI voice changer for Windows built with lock-free SPSC audio buffers, WASAPI exclusive mode, DSP effects, and streaming ONNX Runtime inference.",
    github: "https://github.com/Mayankrana11/V-Morph.git",
  },
  {
    title: "CUDA cuFFT - GPU Accelerated Spectral Engine",
    stack: "CUDA C++ • cuFFT • GPU Computing • Python",
    description:
      "Multi-stream GPU STFT and spectral noise reduction pipeline using batched cuFFT and asynchronous CUDA streams, achieving 3.47x speedup with an interactive spectrogram visualizer.",
    github:
      "https://github.com/Mayankrana11/cuda-cufft-gpu-accelerated-spectral-engine.git",
    live: "https://mayankrana11.github.io/cuda-cufft-gpu-accelerated-spectral-engine/",
  },
  
  {
    title: "ManasAi - AI Powered Medical Health Assistant",
    stack: "Llama Local LLM • Firebase • React",
    description:
      "Conversational healthcare assistant with voice interaction, persistent chat history, and intelligent responses.",
    github: "https://github.com/Mayankrana11/ManasAi.git",
    live: "https://manas-plus.netlify.app/",
  },

  {
    title: "Haru No Yorokobi - Restaurant POS System",
    stack: "React • Express • Node.js",
    description:
      "Modern restaurant ordering ecosystem with immersive UI, checkout flows, and live order management.",
    github: "https://github.com/Mayankrana11/Restaurant-POS-System.git",
    live: "https://haru-no-yorokobi.netlify.app/",
  },
  {
    title: "Shinsou Chess",
    stack: "C/C++ • React • Chess Engine • UI/UX",
    description:
      "Interactive cinematic chess platform with move highlighting, smooth gameplay, and modern visuals.",
    github: "https://github.com/Mayankrana11/shinsou-chess.git",
    live: "https://shinsou-chess.netlify.app/",
  },

  {
    title: "Fleet Management System JAVA GUI",
    stack: "Java • Swing • OOP",
    description:
      "Desktop fleet tracking and management system built with Java GUI architecture and modular components.",
    github: "https://github.com/Mayankrana11/Fleet-Management-System-GUI.git",
  },

  {
    title: "University ERP",
    stack: "Java • MySQL • AWT • Swing",
    description:
      "Centralized academic ERP platform handling attendance, records, scheduling, and administration workflows.",
    github: "https://github.com/Mayankrana11/University-ERP.git",
  },


  {
    title: "RV32I-Emulation-Suite",
    stack: "Python • RISC-V • Systems",
    description:
      "Custom RV32I instruction emulation environment featuring low-level architecture experimentation of RV Assembler & Simulator",
    github: "https://github.com/Mayankrana11/RV32I-Emulation-Suite.git",
  },

  {
    title: "SimpleOS - Lightweight OS built over EGOS2000",
    stack: "C • Operating Systems",
    description:
      "Minimal operating system implementation exploring scheduling, memory, and process handling.",
    github: "https://github.com/Mayankrana11/OS-SimpleOS.git",
  },

  {
    title: "OS - SimpleMultithreader",
    stack: "C/C++ • Concurrency • Threads",
    description:
      "Custom multithreading implementation demonstrating synchronization and low-level thread management.",
    github: "https://github.com/Mayankrana11/OS-SimpleMultithreader.git",
  },

  {
    title: "OS - SimpleSmartLoader",
    stack: "C • ELF Loading • Systems",
    description:
      "Experimental smart loader architecture for efficient executable loading and runtime handling.",
    github: "https://github.com/Mayankrana11/OS-SimpleSmartLoader.git",
  },

  {
    title: "OS - SimpleScheduler",
    stack: "C • CPU Scheduling",
    description:
      "Scheduling subsystem exploring process queues, execution ordering, and runtime optimization.",
    github: "https://github.com/Mayankrana11/OS-SimpleScheduler.git",
  },

  {
    title: "OS - SimpleUnixTerminal",
    stack: "C • Shell • Unix",
    description:
      "Custom Unix-style terminal implementation supporting commands, parsing, and process execution.",
    github: "https://github.com/Mayankrana11/OS-SimpleUnixTerminal.git",
  },

  {
    title: "OS - SimpleLoader",
    stack: "C • Systems • Runtime",
    description:
      "Lightweight executable loader implementation exploring runtime memory management principles.",
    github: "https://github.com/Mayankrana11/OS-SimpleLoader.git",
  },
];

export default function ProjectsSection() {
  const carouselRef = useRef(null);

  const infiniteProjects = [
    ...projects,
    ...projects,
    ...projects
  ];

  useEffect(() => {
    const container = carouselRef.current;

    if (!container) return;

    setTimeout(() => {
      container.scrollLeft =
        container.scrollWidth / 3;
    },100);

    const handleScroll = () => {
      const third =
        container.scrollWidth / 3;

      if (
        container.scrollLeft <= third * 0.5
      ) {
        container.scrollLeft += third;
      }

      if (
        container.scrollLeft >= third * 1.5
      ) {
        container.scrollLeft -= third;
      }
    };

    container.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      container.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);

  const scrollLeft = () => {
    carouselRef.current?.scrollBy({
      left: -1200,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    carouselRef.current?.scrollBy({
      left: 1200,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="projects"
      className="projects-section"
    >
      <div className="projects-bg-layer">
        <img
          src="/images/background.png"
          alt=""
          className="projects-bg-image"
        />
    </div>
      <div className="projects-header">
        <p className="section-label">
          PROJECTS
        </p>

        <h2>
          Selected
          <br />
          Work
        </h2>

        <p className="projects-subtext">
          Systems, interfaces, and immersive
          digital experiences across AI,
          full-stack engineering,
          and systems programming.
        </p>
      </div>

      <div className="projects-carousel-container">

        <button
          className="project-arrow left"
          onClick={scrollLeft}
        >
          ←
        </button>

        <div
          ref={carouselRef}
          className="projects-carousel-wrapper"
        >
          <div className="projects-carousel-track">

            {infiniteProjects.map((project,index)=>(
              <div
                className="project-card-modern"
                key={index}
              >
                <div className="project-card-content">

                  <p className="project-stack">
                    {project.stack}
                  </p>

                  <h3>{project.title}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-links">

                    <a
                      href={project.github}
                      target="_blank"
                    >
                      GitHub →
                    </a>

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        className="live-link"
                      >
                        Live →
                      </a>
                    )}

                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>

        <button
          className="project-arrow right"
          onClick={scrollRight}
        >
          →
        </button>

      </div>
    </section>
  );
}