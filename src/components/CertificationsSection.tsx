
import { Trophy, Award, GraduationCap, Heart, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const certifications = {
  majorCompetitions: [
    {
      id: 1,
      title: "ASEAN Data Science Explorers (ADSE) – National Winner",
      year: "2025",
      description: "Winner award at ASEAN Data Science Explorers 2025 held by ASEAN Foundation among 200+ competitors.",
      organization: "ASEAN Foundation",
      image: "/lovable-uploads/ADSE National.jpg"
    },
    {
      id: 2,
      title: "ASEAN Data Science Explorers (ADSE) – Regional Representative",
      year: "2025",
      description: "Represented Myanmar at the ASEAN Data Science Explorers Regional 2025 in Kuala Lumpur, Malaysia.",
      organization: "ASEAN Foundation",
      image: "/lovable-uploads/ADSE Regional.jpg"
    },
    {
      id: 3,
      title: "Code to Career Hackathon 2025 – Winner",
      year: "2025",
      description: "Winner Award at the Code To Career Hackathon 2025 held by Myanmar Japan Center and JICA organizations.",
      organization: "Myanmar Japan Center & JICA",
      image: "/lovable-uploads/C2C Winner.jpg"
    },
    {
      id: 4,
      title: "Code to Career Hackathon 2025 – People's Choice Award",
      year: "2025",
      description: "People's Choice Award at the Code To Career Hackathon 2025 held by Myanmar Japan Center and JICA organizations.",
      organization: "Myanmar Japan Center & JICA",
      image: "/lovable-uploads/C2C People.jpg"
    },
    {
      id: 5,
      title: "Code to Career Hackathon 2025 – Completion Certificate",
      year: "2025",
      description: "Successfully completed the Code To Career Hackathon 2025 held by Myanmar Japan Center and JICA organizations.",
      organization: "Myanmar Japan Center & JICA",
      image: "/lovable-uploads/C2C Completion.jpg"
    },
    {
      id: 6,
      title: "Science Battle – Winner",
      year: "2024",
      description: "Winner Award at Science Battle in Science Festival 2024 held by the Ministry of Science and Technology Myanmar and RosAtom Russia.",
      organization: "Ministry of Science & Technology Myanmar & RosAtom Russia",
      image: "/lovable-uploads/ScienceBattle.jpg"
    },
    {
      id: 7,
      title: "Cyber Security Awareness Video Competition – Consolation Award",
      year: "2023",
      description: "Consolation award at the Cyber Security Awareness Video Competition 2023 held by the Ministry of Transportation and Communication.",
      organization: "Ministry of Transport and Communications",
      image: "/lovable-uploads/VideoComp.jpg"
    },
    {
      id: 8,
      title: "2nd China–Myanmar Innovation & Entrepreneurship Competition – Semi-Finalist",
      year: "2023",
      description: "Semi-Final award at the 2nd China-Myanmar Innovation and Entrepreneurship Competition 2023.",
      organization: "China-Myanmar Cooperation",
      image: "/lovable-uploads/ChinaMyanmar.jpg"
    }
  ],
  professionalCertifications: [
    {
      id: 9,
      title: "ITPEC – Fundamental Engineer (FE) Certification",
      year: "2024",
      description: "Passed the ITPEC – FE exam held by MCPA in 2024.",
      organization: "Myanmar Computer Professionals Association (MCPA)",
      image: "/lovable-uploads/FE.jpg"
    },
    {
      id: 10,
      title: "ITPEC – Information Technology Passport (IP) Certification",
      year: "2023",
      description: "Passed the ITPEC – IP exam held by MCPA in 2023.",
      organization: "Myanmar Computer Professionals Association (MCPA)",
      image: "/lovable-uploads/IP.jpg"
    },
    {
      id: 11,
      title: "NAT-TEST Japanese Language Proficiency – N4",
      year: "2025",
      description: "Passed the NAT-TEST Japanese Language Proficiency Test N4 in 2025.",
      organization: "NAT-TEST",
      image: "/lovable-uploads/N4.jpg"
    }
  ],
  universityCertificates: [
    {
      id: 12,
      title: "UIT – ADSE National Winner Certificate",
      year: "2025",
      description: "Winner award at ASEAN Data Science Explorers 2025 – certificate issued by the University of Information Technology.",
      organization: "University of Information Technology",
      image: "/lovable-uploads/UIT ADSE.jpg"
    },
    {
      id: 13,
      title: "UIT – Science Battle Winner Certificate",
      year: "2024",
      description: "Winner Award at Science Battle in Science Festival 2024 – certificate issued by the University of Information Technology.",
      organization: "University of Information Technology",
      image: "/lovable-uploads/UIT ScienceBattle.jpg"
    },
    {
      id: 14,
      title: "UIT – Cyber Security Video Competition Certificate",
      year: "2023",
      description: "Consolation award at the Cyber Security Awareness Video Competition 2023 – certificate issued by the University of Information Technology.",
      organization: "University of Information Technology",
      image: "/lovable-uploads/UIT Video.jpg"
    }
  ],
  volunteerExperience: [
    {
      id: 15,
      title: "UMFCCI Volunteer",
      year: "2019",
      description: "Volunteered at the Union of Myanmar Federation of Chambers of Commerce and Industry in 2019.",
      organization: "UMFCCI",
      image: "/lovable-uploads/UMFCCI 1.jpg"
    },
    {
      id: 16,
      title: "UMFCCI Volunteer",
      year: "2022",
      description: "Volunteered at the Union of Myanmar Federation of Chambers of Commerce and Industry in 2022.",
      organization: "UMFCCI",
      image: "/lovable-uploads/UMFCCI 2.jpg"
    },
    {
      id: 17,
      title: "MCPA Day – Student Representative",
      year: "2020",
      description: "Volunteered as the Student Representative at the MCPA (Myanmar Computer Professional Association) Day Event in 2020.",
      organization: "MCPA",
      image: "/lovable-uploads/Volunteer MCPA.jpg"
    },
    {
      id: 18,
      title: "University Fresher Welcome – Organizer",
      year: "2024",
      description: "Volunteered as the Organizer at the University's Fresher Welcome Event 2024.",
      organization: "University of Information Technology",
      image: "/lovable-uploads/Volunteer FW.jpg"
    }
  ]
};

const CertificationsSection = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCertClick = (cert) => {
    setSelectedCert(cert);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCert(null);
  };

  const renderCertCards = (certList) => {
    return certList.map((cert) => (
      <Card 
        key={cert.id} 
        className="bg-card/50 hover:shadow-md transition-shadow cursor-pointer"
        onClick={() => handleCertClick(cert)}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-lg leading-tight">{cert.title}</CardTitle>
            <Badge variant="secondary" className="shrink-0">{cert.year}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-2">{cert.description}</p>
          <p className="text-xs text-muted-foreground italic">{cert.organization}</p>
        </CardContent>
      </Card>
    ));
  };

  return (
    <section className="py-16" id="certifications">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Certificates & Awards</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Professional certifications, recognitions, and awards I've received.
          </p>
        </div>

        <div className="space-y-12">
          {/* Major Competitions & Achievements */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Trophy className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-bold">Major Competitions & Achievements</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {renderCertCards(certifications.majorCompetitions)}
            </div>
          </div>

          {/* Professional Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Award className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-bold">Professional Certifications</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {renderCertCards(certifications.professionalCertifications)}
            </div>
          </div>

          {/* University-Issued Certificates */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-bold">University-Issued Certificates</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {renderCertCards(certifications.universityCertificates)}
            </div>
          </div>

          {/* Volunteer Experience */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Heart className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-bold">Volunteer Experience</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {renderCertCards(certifications.volunteerExperience)}
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Detail Modal */}
      <Dialog open={isModalOpen} onOpenChange={handleCloseModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-2xl pr-8">{selectedCert?.title}</DialogTitle>
              <Button variant="ghost" size="icon" onClick={handleCloseModal}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </DialogHeader>
          
          {selectedCert && (
            <div className="mt-6 space-y-4">
              <div>
                <p className="text-muted-foreground mb-2">{selectedCert.description}</p>
                <p className="text-sm text-muted-foreground italic">{selectedCert.organization}</p>
                <Badge variant="secondary" className="mt-2">{selectedCert.year}</Badge>
              </div>
              
              {selectedCert.image && (
                <div className="mt-6">
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="w-full h-auto rounded-lg border shadow-md"
                  />
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default CertificationsSection;
