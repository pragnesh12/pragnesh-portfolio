const Projects = () => {
  const projects = [
    {
      title: "uDo! - An Advanced Task Management App",
      description:
        'I was developing "uDo," an advanced task management app inspired by traditional Todo apps. Leveraging the MERN stack, TypeScript, Prisma, PostgreSQL, and Context API, I am integrating robust features to enhance user experience and functionality. This project highlights my growing proficiency in modern web development and scalable application architecture.',
      period: "Nov 2024 - Dec 2024",
      github: "https://github.com/pragnesh12/U-Do",
      technologies: [
        "MERN Stack",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Context API",
      ],
      status: "In Development",
      features: [
        "Advanced task management with categories and priorities",
        "Real-time updates and notifications",
        "User authentication and authorization",
        "Responsive design for all devices",
        "Database integration with PostgreSQL",
      ],
    },
    {
      title: "chaTTer - A One To One Private Chat Application",
      description:
        "Chatter is a one-to-one private chat application developed using Socket.IO for real-time communication. It ensures secure, seamless messaging with features like live updates and efficient data handling. Designed for scalability and performance, Chatter demonstrates expertise in implementing WebSocket technology and creating dynamic, user-centric applications.",
      period: "Aug 2024 - Oct 2024",
      github: "https://github.com/pragnesh12/chaTTer",
      technologies: [
        "Socket.IO",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Real-time Communication",
      ],
      status: "Completed",
      features: [
        "Real-time messaging with Socket.IO",
        "Private one-to-one chat rooms",
        "Message history and persistence",
        "User authentication system",
        "Responsive web interface",
      ],
    },
    {
      title: "NextHire - Job Portal",
      description:
        "A comprehensive job portal built using advanced web technologies. This project showcases full-stack development skills with features for job posting, application management, and user authentication. Led the development team and managed the complete project lifecycle.",
      period: "College Minor Project",
      github: "https://github.com/pragnesh12/NextHire",
      technologies: [
        "Full Stack",
        "Web Technologies",
        "Team Leadership",
        "Project Management",
      ],
      status: "Completed",
      features: [
        "Job posting and application system",
        "User registration and authentication",
        "Admin dashboard for job management",
        "Search and filter functionality",
        "Responsive design implementation",
      ],
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "In Development":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
    }
  };

  return (
    <section
      id="projects"
      className="section-padding bg-gray-50 dark:bg-dark-900"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Projects
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Showcasing my passion for building real-world applications with
            modern technologies
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="card p-8 group">
              {/* Project Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                    <span>{project.period}</span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        project.status
                      )}`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors ml-4"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              </div>

              {/* Project Description */}
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Key Features */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Key Features:
                </h4>
                <ul className="space-y-2">
                  {project.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <span className="text-primary-600 dark:text-primary-400 mr-2 mt-1">
                        •
                      </span>
                      <span className="text-gray-700 dark:text-gray-300 text-sm">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Technologies Used:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Actions */}
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 text-center"
                >
                  View on GitHub
                </a>
                {project.status === "Completed" && (
                  <button className="btn-secondary flex-1">Live Demo</button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Interested in Collaborating?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              I'm always open to discussing new opportunities and exciting
              projects. Let's build something amazing together!
            </p>
            <a href="#contact" className="btn-primary">
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
