export default function Curriculum() {
  const modules = [
    {
      number: "01",
      title: "ECU Fundamentals",
      lessons: 6,
      duration: "2 hours",
      topics: [
        "Introduction to Engine Control Units",
        "ECU Architecture and Components",
        "Understanding ECU Communication Protocols",
        "Basic Electronics for ECU Repair"
      ]
    },
    {
      number: "02",
      title: "Diagnostic Tools & Equipment",
      lessons: 5,
      duration: "1.5 hours",
      topics: [
        "OBD-II Scanners and Diagnostic Tools",
        "Oscilloscopes and Multimeters",
        "ECU Programming Hardware",
        "Software Tools for Diagnostics"
      ]
    },
    {
      number: "03",
      title: "Reading & Understanding ECU Data",
      lessons: 7,
      duration: "3 hours",
      topics: [
        "Interpreting Diagnostic Trouble Codes",
        "Live Data Analysis",
        "Freeze Frame Data",
        "ECU Memory Maps and Parameters"
      ]
    },
    {
      number: "04",
      title: "ECU Circuit Analysis",
      lessons: 8,
      duration: "3.5 hours",
      topics: [
        "Power Supply Circuits",
        "Sensor Input Circuits",
        "Actuator Output Circuits",
        "Communication Bus Systems (CAN, LIN, FlexRay)"
      ]
    },
    {
      number: "05",
      title: "Common ECU Failures",
      lessons: 6,
      duration: "2.5 hours",
      topics: [
        "Power Supply Issues",
        "Driver Circuit Failures",
        "Memory Corruption",
        "Component-Level Failures"
      ]
    },
    {
      number: "06",
      title: "ECU Repair Techniques",
      lessons: 9,
      duration: "4 hours",
      topics: [
        "Component-Level Repair",
        "BGA Rework and Reballing",
        "EEPROM Reading and Writing",
        "Microcontroller Replacement"
      ]
    },
    {
      number: "07",
      title: "ECU Programming & Flashing",
      lessons: 7,
      duration: "3 hours",
      topics: [
        "ECU Cloning and Backup",
        "Software Flashing Procedures",
        "Immobilizer Programming",
        "VIN Programming and Adaptation"
      ]
    },
    {
      number: "08",
      title: "Advanced Diagnostics",
      lessons: 8,
      duration: "3.5 hours",
      topics: [
        "Network Diagnostics",
        "Intermittent Fault Diagnosis",
        "Advanced Oscilloscope Techniques",
        "Reverse Engineering ECU Functions"
      ]
    },
    {
      number: "09",
      title: "Manufacturer-Specific Systems",
      lessons: 6,
      duration: "2.5 hours",
      topics: [
        "Bosch ECU Systems",
        "Delphi/Aptiv ECU Systems",
        "Continental ECU Systems",
        "Denso ECU Systems"
      ]
    },
    {
      number: "10",
      title: "Hybrid & Electric Vehicle ECUs",
      lessons: 5,
      duration: "2 hours",
      topics: [
        "HV Battery Management Systems",
        "Inverter Control Units",
        "Motor Control ECUs",
        "Safety and Precautions"
      ]
    },
    {
      number: "11",
      title: "Business & Workshop Setup",
      lessons: 4,
      duration: "1.5 hours",
      topics: [
        "Setting Up an ECU Repair Business",
        "Pricing and Service Offerings",
        "Legal and Liability Considerations",
        "Marketing Your Services"
      ]
    },
    {
      number: "12",
      title: "Real-World Case Studies",
      lessons: 10,
      duration: "4 hours",
      topics: [
        "Case Study: No Start Condition",
        "Case Study: Communication Errors",
        "Case Study: Performance Issues",
        "Case Study: Complete ECU Rebuild"
      ]
    }
  ];

  return (
    <section id="curriculum" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Complete Course Curriculum
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            12 comprehensive modules covering everything from basics to advanced ECU repair
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {modules.map((module, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-xl transition-all p-6"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">{module.number}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {module.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      {module.lessons} lessons
                    </span>
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {module.duration}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {module.topics.map((topic, topicIndex) => (
                      <li key={topicIndex} className="flex items-start text-sm text-gray-600">
                        <svg className="w-5 h-5 text-primary-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-primary-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Total Course Content</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-4xl font-bold mb-2">71</div>
              <div className="text-primary-100">Video Lessons</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">33+</div>
              <div className="text-primary-100">Hours Content</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">12</div>
              <div className="text-primary-100">Modules</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">∞</div>
              <div className="text-primary-100">Lifetime Access</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
