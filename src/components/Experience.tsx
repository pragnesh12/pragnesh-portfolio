const Experience = () => {
  const experiences = [
    {
      title: "Full Stack Developer",
      company: "Koolmind Technolab LLP",
      location: "Ahmedabad, Gujarat",
      period: "Jan 2025 - Present",
      type: "Full-time",
      achievements: [
        "Building scalable web applications with the MERN stack and contributing deeply to backend architecture and API development",
        "Managing AWS server-side infrastructure including EC2, S3 ensuring smooth deployments and high system reliability",
        "Working closely with cross-functional teams and clients to deliver clean, efficient solutions — always learning and levelling up with the latest tech",
      ],
      technologies: [
        "MERN Stack",
        "AWS",
        "EC2",
        "S3",
        "API Development",
        "Backend Architecture",
      ],
    },
    {
      title: "MERN Stack Developer Intern",
      company: "Kretoss Technologies",
      location: "Ahmedabad, Gujarat",
      period: "Aug 2024 - Nov 2024",
      type: "Internship",
      achievements: [
        "Collaborated closely with a dynamic development team to design and build responsive web applications",
        "Applied skills in React.js, Node.js, MongoDB, and Express to enhance application functionality and improve user experiences",
        "Gained hands-on experience with the full development lifecycle, from initial concept to deployment",
        "Refined knowledge of JavaScript, API integration, and data management",
      ],
      technologies: [
        "React.js",
        "Node.js",
        "MongoDB",
        "Express.js",
        "JavaScript",
        "API Integration",
      ],
    },
  ];

  const leadership = [
    {
      title: "Project Leader",
      project: "NextHire Job Portal Development",
      description:
        "Led the successful development of NextHire, a job portal built using advanced web technologies, as part of my college minor project. Embraced the role of project leader, fostering collaboration and delivering a feature-rich platform while gaining valuable team leadership and project management experience.",
      github: "https://github.com/pragnesh12/NextHire",
      technologies: [
        "Team Leadership",
        "Project Management",
        "Web Technologies",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="section-padding bg-white dark:bg-dark-800"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Experience
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            My professional journey in web development, from internships to
            full-stack roles
          </p>
        </div>

        {/* Work Experience */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8 text-center">
            Work Experience
          </h3>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="card p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {exp.title}
                    </h4>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-gray-600 dark:text-gray-400">
                      <span className="font-semibold text-primary-600 dark:text-primary-400">
                        {exp.company}
                      </span>
                      <span>•</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-start lg:items-end mt-4 lg:mt-0">
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                      {exp.period}
                    </span>
                    <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <div className="mb-6">
                  <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Key Achievements:
                  </h5>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achievementIndex) => (
                      <li key={achievementIndex} className="flex items-start">
                        <span className="text-primary-600 dark:text-primary-400 mr-2 mt-1">
                          •
                        </span>
                        <span className="text-gray-700 dark:text-gray-300">
                          {achievement}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Technologies Used:
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership Experience */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8 text-center">
            Leadership Experience
          </h3>
          <div className="space-y-8">
            {leadership.map((role, index) => (
              <div key={index} className="card p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {role.title}
                    </h4>
                    <h5 className="text-xl font-semibold text-primary-600 dark:text-primary-400 mb-2">
                      {role.project}
                    </h5>
                  </div>
                  <div className="mt-4 lg:mt-0">
                    <a
                      href={role.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      View Project
                    </a>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {role.description}
                  </p>
                </div>

                <div>
                  <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Skills Demonstrated:
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {role.technologies.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline indicator */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 text-gray-600 dark:text-gray-400">
            <div className="w-3 h-3 bg-primary-600 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">
              More opportunities ahead...
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
