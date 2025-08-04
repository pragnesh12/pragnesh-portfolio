const About = () => {
  const skills = [
    {
      category: "Languages",
      items: ["HTML", "CSS", "Tailwind", "JavaScript", "TypeScript", "Python"],
    },
    { category: "Frontend", items: ["React.js", "Next.js"] },
    { category: "Backend", items: ["Node.js", "Express.js"] },
    { category: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL"] },
    {
      category: "Tools & Cloud",
      items: ["Git", "GitHub", "WebSocket", "ORM", "AWS"],
    },
  ];

  const education = [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Silver Oak University",
      period: "Aug 2022 - Mar 2025",
      details: "Graduated with 9.73 CGPA",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Prakash High School",
      period: "March 2021 - Aug 2022",
      details: "",
    },
  ];

  const certifications = [
    {
      name: "Deakin University Global Job Readiness Program (Foundation Level)",
      issuer: "DeakinCo. through Skill India Digital Hub",
      date: "May 17, 2024",
      details:
        "Successfully completed the course focusing on essential job readiness skills",
    },
    {
      name: "Python 3.4.3 Certification",
      issuer:
        "Silver Oak College of Computer Application in collaboration with Spoken Tutorial Project, IIT Bombay",
      score: "66.57%",
      details: "Successfully completed the Python 3.4.3 test",
    },
  ];

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-dark-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Full Stack Developer skilled in JavaScript, TypeScript, React,
            Node.js, and PostgreSQL, with a strong focus on writing clean,
            scalable, and maintainable code.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Skills Section */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Skills & Technologies
            </h3>
            <div className="space-y-6">
              {skills.map((skillGroup, index) => (
                <div key={index} className="card p-6">
                  <h4 className="text-lg font-semibold text-primary-600 dark:text-primary-400 mb-3">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Education & Certifications
            </h3>

            {/* Education */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                Education
              </h4>
              {education.map((edu, index) => (
                <div key={index} className="card p-6">
                  <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {edu.degree}
                  </h5>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-1">
                    {edu.institution}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                    {edu.period}
                  </p>
                  {edu.details && (
                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                      {edu.details}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                Certifications
              </h4>
              {certifications.map((cert, index) => (
                <div key={index} className="card p-6">
                  <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {cert.name}
                  </h5>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-1">
                    {cert.issuer}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {cert.date && <span>{cert.date}</span>}
                    {cert.score && <span>Score: {cert.score}</span>}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">
                    {cert.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Personal Info */}
        <div className="mt-16 card p-8">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
            Personal Information
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                📍
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                Location
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                Ahmedabad, Gujarat
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                📧
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                Email
              </h4>
              <a
                href="mailto:heypragnesh@gmail.com"
                className="text-primary-600 dark:text-primary-400 hover:underline"
              >
                heypragnesh@gmail.com
              </a>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                📱
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                Phone
              </h4>
              <a
                href="tel:+917485946310"
                className="text-primary-600 dark:text-primary-400 hover:underline"
              >
                +91 7485946310
              </a>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                💼
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                Experience
              </h4>
              <p className="text-gray-600 dark:text-gray-400">2+ Years</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
