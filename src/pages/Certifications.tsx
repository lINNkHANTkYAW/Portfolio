
import CertificationsSection from "@/components/CertificationsSection";

const Certifications = () => {
  return (
    <div className="pt-24 pb-16"> {/* Adding padding-top to account for fixed navbar */}
      <div className="container mx-auto px-4 mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Certifications & Awards</h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
          Professional certifications, recognition, and awards I've received throughout my career.
        </p>
      </div>
      
      <CertificationsSection />
    </div>
  );
};

export default Certifications;
