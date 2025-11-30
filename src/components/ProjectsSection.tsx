
import { Activity, Users, Briefcase, GraduationCap, Shield, Zap, QrCode, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useState } from "react";
import ProjectDetailModal from "./ProjectDetailModal";

const projects = [
  {
    title: "Community-Based-Platform-",
    role: "Full Stack Developer",
    tech: "PHP, MySQL, JavaScript, HTML/CSS",
    description: "A collaborative online platform enabling users to share community updates, resources, and events. Features include user authentication, content posting, discussion forums, and community support tools. Developed using PHP for accessibility and rapid deployment.",
    detailedOverview: "This community-driven platform serves as a digital hub for local communities to connect, share information, and collaborate on various initiatives. The system features robust user authentication and authorization mechanisms, allowing members to create profiles, post updates, and engage in meaningful discussions. The platform includes comprehensive content management capabilities, enabling users to share resources, organize events, and build community support networks. Built with PHP to ensure wide accessibility and rapid deployment across various hosting environments, the system prioritizes user-friendly interfaces and seamless interaction experiences. The discussion forum functionality facilitates threaded conversations, topic categorization, and community moderation tools.",
    technologies: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "Session Management", "AJAX", "Bootstrap", "jQuery"],
    screenshots: [],
    githubUrl: "https://github.com/lINNkHANTkYAW/Community-Based-Platform-",
    tags: ["Web Development", "Community Platform", "PHP", "Full Stack"],
    icon: <Users className="h-5 w-5 text-primary" />,
  },
  {
    title: "Waste-To-Value - Supply-Chain-Management-System",
    role: "Project Lead, Developer",
    tech: "JavaEE, MySQL, Maven, JSP",
    description: "An enterprise-level system aimed at monitoring and optimizing supply chain operations with a focus on sustainability. The system tracks carbon footprints, resource usage, vendor performance, and logistics efficiency. Developed using JavaEE to ensure robustness, modularity, and secure enterprise workflows.",
    detailedOverview: "This comprehensive enterprise supply chain management system addresses the critical need for sustainable business operations by integrating environmental impact tracking directly into supply chain workflows. The platform features advanced carbon footprint calculation algorithms that analyze every stage of the supply chain, from raw material sourcing to final product delivery. The system monitors resource usage patterns, vendor performance metrics, and logistics efficiency indicators, providing actionable insights for optimization. Built with JavaEE architecture, the application ensures enterprise-grade security, scalability, and modularity. Key features include real-time tracking dashboards, automated reporting for sustainability compliance, vendor performance scoring systems, and predictive analytics for supply chain optimization. The system supports complex multi-tier supply chain networks and integrates with various logistics platforms.",
    technologies: ["Java EE", "MySQL", "Maven", "JSP", "Servlets", "JDBC", "Tomcat", "Session Management", "Enterprise JavaBeans"],
    screenshots: [],
    githubUrl: "https://github.com/lINNkHANTkYAW/Waste-To-Value",
    tags: ["Enterprise", "Supply Chain", "Sustainability", "JavaEE", "Backend"],
    icon: <Briefcase className="h-5 w-5 text-primary" />,
  },
  {
    title: "Smart-Disaster-Response-Platform",
    role: "Full Stack Developer",
    tech: "Next.js, React, TypeScript, Node.js",
    description: "A web-based real-time disaster management platform designed to support emergency teams and local authorities. It integrates geolocation, live alerts, resource mapping, and communication tools to coordinate disaster response efficiently. Built with Next.js for fast rendering, scalability, and improved user experience.",
    detailedOverview: "This critical infrastructure platform revolutionizes disaster response coordination by providing real-time situational awareness and resource management capabilities. The system integrates advanced geolocation services to track emergency personnel, affected areas, and resource distribution in real-time. Live alert systems ensure immediate notification of critical events, while comprehensive resource mapping enables efficient allocation of personnel, equipment, and supplies. The platform features robust communication tools that facilitate coordination between multiple agencies and response teams. Built with Next.js for optimal performance and scalability, the system handles high traffic during emergency situations. Key features include interactive map visualizations, automated alert routing, resource inventory management, incident reporting systems, and multi-agency coordination dashboards. The platform prioritizes reliability and speed, critical factors during disaster scenarios.",
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Geolocation APIs", "WebSockets", "Real-time Data", "Map Integration", "Push Notifications"],
    screenshots: [],
    githubUrl: "https://github.com/lINNkHANTkYAW/Smart-Disaster-Response-Platform",
    tags: ["Full Stack", "Real-time Systems", "Emergency Management", "Next.js", "Geolocation"],
    icon: <Shield className="h-5 w-5 text-primary" />,
  },
  {
    title: "Interactive-E-Learning-Quiz-Generator-",
    role: "Full Stack Developer",
    tech: "React, Node.js, MySQL, JavaScript",
    description: "A system where teachers can create quizzes, choose question types, auto-shuffle questions and view student scores. Interactive UI so that also young students can learn as well. Students also get marks and badges.",
    detailedOverview: "This comprehensive e-learning platform transforms the quiz creation and assessment experience for educators and students alike. The system empowers teachers with intuitive quiz creation tools supporting multiple question types including multiple choice, true/false, short answer, and matching questions. Advanced features include automatic question shuffling to prevent cheating, customizable scoring systems, and comprehensive analytics dashboards for tracking student performance. The platform features an engaging, child-friendly interface designed to make learning fun and interactive for young students. Gamification elements such as badges, achievement systems, and progress tracking motivate students while providing teachers with valuable insights into learning patterns. The system supports real-time quiz administration, automated grading, detailed performance reports, and progress visualization tools that help educators identify areas where students need additional support.",
    technologies: ["React", "Node.js", "Express", "MySQL", "JavaScript", "HTML5", "CSS3", "RESTful APIs", "Session Management"],
    screenshots: [],
    githubUrl: "https://github.com/lINNkHANTkYAW/Interactive-E-Learning-Quiz-Generator-",
    tags: ["Education Technology", "Full Stack", "Gamification", "React", "E-Learning"],
    icon: <GraduationCap className="h-5 w-5 text-primary" />,
  },
  {
    title: "Smart-Queue-Management-System",
    role: "Full Stack Developer",
    tech: "React, Node.js, WebSockets, QR Code Generation",
    description: "A web-based ticketing system for clinics or offices: People scan a QR and they get a queue number. It has live queue status screen. It alerts web notification when it's almost their turn. It has an Admin dashboard to manage queue flow.",
    detailedOverview: "This innovative queue management system digitizes and streamlines waiting experiences in healthcare facilities and office environments. The platform eliminates physical ticket systems by generating unique QR codes that users scan to instantly join a queue. The system features real-time queue status displays that update automatically, showing current position and estimated wait times. Advanced notification systems alert users via web notifications when their turn is approaching, allowing them to wait comfortably without constant monitoring. The comprehensive admin dashboard provides queue managers with powerful tools to control queue flow, prioritize urgent cases, manage multiple service counters, and analyze queue patterns. The system supports multiple queue types, priority management, appointment integration, and detailed analytics for optimizing service efficiency. Built with real-time WebSocket technology for instant updates across all connected devices.",
    technologies: ["React", "Node.js", "WebSockets", "QR Code APIs", "Real-time Updates", "Push Notifications", "Express", "MySQL", "Socket.io"],
    screenshots: [],
    githubUrl: "https://github.com/lINNkHANTkYAW/Smart-Queue-Management-System",
    tags: ["Queue Management", "Real-time Systems", "Healthcare Tech", "QR Codes", "Full Stack"],
    icon: <Zap className="h-5 w-5 text-primary" />,
  },
  {
    title: "Restaurant_Management_System",
    role: "Full Stack Developer",
    tech: "PHP, MySQL, JavaScript, HTML/CSS",
    description: "A complete management system for restaurants covering table reservations, order processing, menu control, billing, and customer feedback. Built with PHP to deliver seamless backend operations and an intuitive user interface.",
    detailedOverview: "This comprehensive restaurant management system streamlines all aspects of restaurant operations from front-of-house to back-of-house management. The platform features sophisticated table reservation management that optimizes seating arrangements and reduces wait times. The order processing system integrates seamlessly with kitchen operations, enabling real-time order tracking from placement to delivery. Dynamic menu management allows restaurant staff to update availability, pricing, and special offers instantly. The integrated billing system handles complex scenarios including split bills, discounts, taxes, and multiple payment methods. Customer feedback collection and analysis tools help restaurants improve service quality and customer satisfaction. The system includes inventory tracking, staff management, sales analytics, and reporting dashboards. Built with PHP for reliable backend operations, the system ensures fast response times and handles high transaction volumes during peak dining hours.",
    technologies: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "AJAX", "Session Management", "Payment Integration", "Bootstrap"],
    screenshots: [],
    githubUrl: "https://github.com/lINNkHANTkYAW/Restaurant_Management_System",
    tags: ["Restaurant Tech", "Full Stack", "PHP", "Business Management", "Point of Sale"],
    icon: <UtensilsCrossed className="h-5 w-5 text-primary" />,
  },
  {
    title: "QR_Code_Attendance_System",
    role: "Full Stack Developer",
    tech: "PHP, MySQL, QR Code Generation, JavaScript",
    description: "A smart QR code Attendance system that can be used in universities, offices and industries.",
    detailedOverview: "This intelligent attendance management system revolutionizes traditional attendance tracking by leveraging QR code technology for seamless, contactless check-in processes. The system generates unique QR codes for each session, class, or event, which participants scan to automatically record their attendance. The platform supports multiple organizational contexts including universities for class attendance, corporate offices for employee tracking, and industrial facilities for shift management. Advanced features include real-time attendance monitoring, automated absence notifications, detailed attendance reports, and integration with existing organizational systems. The system provides administrators with comprehensive dashboards to view attendance statistics, generate reports, and identify patterns. Built with security in mind, the platform includes fraud prevention mechanisms, time-based QR code expiration, and audit trails for compliance purposes. The system supports bulk operations, export functionality, and customizable attendance policies.",
    technologies: ["PHP", "MySQL", "QR Code Generation", "JavaScript", "HTML5", "CSS3", "Session Management", "Report Generation", "Data Export"],
    screenshots: [],
    githubUrl: "https://github.com/lINNkHANTkYAW/QR_Code_Attendance_System",
    tags: ["Attendance Management", "QR Codes", "PHP", "Enterprise Solution", "Automation"],
    icon: <QrCode className="h-5 w-5 text-primary" />,
  },
  {
    title: "STTS Edu Spark",
    role: "Founder & System Architect",
    tech: "React, Spring Boot, MySQL, JWT Authentication",
    description: "Comprehensive educational management platform for the STTS organization. Includes student-tutor matching, class scheduling, progress tracking, payment management, and performance analytics with role-based access control.",
    detailedOverview: "STTS Edu Spark represents a comprehensive educational ecosystem designed to revolutionize learning experiences within the STTS organization. The platform features sophisticated algorithms for optimal student-tutor pairing based on learning styles, academic performance, subject expertise, and personality compatibility. Advanced scheduling systems coordinate complex timetables across multiple locations, accommodating various time zones and availability constraints. The integrated progress tracking system provides detailed insights into student performance, learning patterns, and areas requiring additional support. Payment management capabilities streamline financial transactions, subscription handling, and revenue tracking. The platform includes comprehensive performance analytics dashboards that help administrators make data-driven decisions. Built with role-based access control, the system ensures appropriate permissions for students, tutors, administrators, and parents. The platform supports scalability to handle thousands of concurrent users while maintaining optimal performance.",
    technologies: ["React", "Spring Boot", "MySQL", "JWT Authentication", "Spring Security", "RESTful APIs", "Payment Integration", "Analytics", "Redis"],
    screenshots: [],
    githubUrl: "https://github.com/lINNkHANTkYAW/stts-edu-spark",
    tags: ["Education Technology", "Full Stack", "System Architecture", "Enterprise", "Spring Boot"],
    icon: <GraduationCap className="h-5 w-5 text-primary" />,
  },
  {
    title: "Arduino-based Medical Robot",
    role: "Project Lead",
    tech: "Arduino, sensors, camera, scheduling system",
    description: "A robot that detects patient symptoms and dispenses medicine automatically. Integrated multiple sensors with Arduino for automated health monitoring and response.",
    detailedOverview: "This innovative medical robot project combines Arduino microcontroller technology with advanced sensor integration to create an autonomous healthcare monitoring system. The robot features real-time patient symptom detection through multiple sensor arrays including temperature, heart rate, and motion sensors. The automated medicine dispensing mechanism ensures accurate dosage delivery based on detected symptoms and prescribed medication schedules. The system includes intelligent scheduling capabilities that coordinate medication times, patient check-ins, and emergency response protocols. Integrated camera systems enable remote monitoring and visual symptom assessment. The robot addresses critical healthcare accessibility challenges by providing 24/7 monitoring and immediate response capabilities, particularly valuable in remote or understaffed medical facilities. The system includes safety mechanisms, error detection, and logging capabilities for medical compliance.",
    technologies: ["Arduino IDE", "C++", "Sensor Integration", "Camera Module", "Real-time Systems", "Medical Device Programming", "Motor Control", "Serial Communication"],
    screenshots: [],
    githubUrl: "",
    tags: ["Hardware", "Medical Technology", "IoT", "Automation", "Arduino"],
    icon: <Activity className="h-5 w-5 text-primary" />,
  },
  {
    title: "Smart Bridge Project",
    role: "Team Leader",
    tech: "Arduino, sensors",
    description: "Innovative smart bridge concept with automated safety features and monitoring systems. Showcased at Science Festival 2023.",
    detailedOverview: "An innovative smart infrastructure project that revolutionizes bridge safety and monitoring through IoT technology. The smart bridge system integrates multiple sensor networks for real-time structural health monitoring, detecting vibrations, stress points, and potential structural weaknesses. The system features automated traffic flow optimization that adjusts based on real-time conditions, weather monitoring systems that provide early warnings for adverse conditions, and predictive maintenance alerts that help prevent catastrophic failures. The project demonstrates the future of intelligent infrastructure with features like load distribution monitoring, vibration analysis, and emergency response automation. Advanced data analytics process sensor information to provide actionable insights for infrastructure management. Successfully presented at Science Festival 2023, the project showcases the potential for smart city infrastructure development and demonstrates how IoT technology can enhance public safety.",
    technologies: ["Arduino", "Sensor Networks", "IoT Protocols", "Data Analytics", "Real-time Monitoring", "C++", "Wireless Communication"],
    screenshots: [],
    githubUrl: "",
    tags: ["IoT", "Infrastructure", "Innovation", "Hardware", "Smart Cities"],
    icon: <Activity className="h-5 w-5 text-primary" />,
  },
  {
    title: "Escape Room Project",
    role: "Team Leader",
    tech: "Various technologies",
    description: "Interactive escape room experience showcasing problem-solving through technology. Presented at Youth and Literature Event (76th Independence Day).",
    detailedOverview: "An immersive interactive escape room experience that combines storytelling, technology, and problem-solving challenges to create an engaging educational experience. The project features integrated puzzle systems that require participants to use critical thinking and teamwork to progress. RFID-based interaction mechanisms enable seamless interaction with physical objects and digital interfaces. Automated lighting and sound control systems create atmospheric experiences that enhance immersion. Progressive difficulty algorithms adapt to player performance, ensuring appropriate challenge levels. The escape room incorporates historical themes relevant to Myanmar's independence, creating an educational experience that teaches history through interactive engagement. Designed to showcase how technology can enhance traditional entertainment while promoting critical thinking, teamwork, and cultural appreciation. The project was successfully demonstrated at the 76th Independence Day celebration, receiving positive feedback for its innovative approach to combining education and entertainment.",
    technologies: ["RFID Systems", "Arduino", "Lighting Control", "Sound Engineering", "Game Logic Programming", "User Experience Design", "Sensor Integration"],
    screenshots: [],
    githubUrl: "",
    tags: ["Interactive Design", "Entertainment Tech", "Team Leadership", "Innovation", "Education"],
    icon: <Users className="h-5 w-5 text-primary" />,
  },
];

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section className="py-16" id="projects">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Projects</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore some of the projects I've worked on throughout my academic and professional journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="bg-card/50 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => handleProjectClick(project)}
            >
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <div className="bg-primary/10 p-2 rounded-full">{project.icon}</div>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground mb-4">
                  <strong>Role:</strong> {project.role}
                </CardDescription>
                <p>{project.description}</p>
              </CardContent>
              <CardFooter className="flex justify-between border-t pt-4">
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium">Tech:</span> {project.tech}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      <ProjectDetailModal 
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default ProjectsSection;
