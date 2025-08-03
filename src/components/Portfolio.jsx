import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

function Card({ children, className }) {
  return <div className={`bg-white rounded-xl p-4 shadow ${className}`}>{children}</div>;
}
function CardContent({ children }) {
  return <div>{children}</div>;
}
function Button({ children, className, ...props }) {
  return (
    <button className={`px-4 py-2 rounded-md font-semibold transition ${className}`} {...props}>
      {children}
    </button>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          setMenuOpen(false);
        }
      });
    });
  }, []);

  const sampleProjects = [
    { title: "Email Management Workflow", description: "A sample organized Gmail workflow for efficient inbox handling.", image: "/projects/email-workflow.jpg" },
    { title: "Social Media Calendar Demo", description: "A monthly social media posting schedule created for clients.", image: "/projects/social-calendar.jpg" },
    { title: "Client Data Spreadsheet Template", description: "A sample Google Sheet for organizing client information.", image: "/projects/client-data.jpg" }
  ];

  const testimonials = [
    { quote: "This VA helped me streamline my workflow and save time.", name: "Sarah Johnson", role: "Startup Founder", photo: "/testimonials/person1.jpg" },
    { quote: "Very reliable and detail-oriented!", name: "Michael Lee", role: "Marketing Manager", photo: "/testimonials/person2.jpg" },
    { quote: "My schedule has never been this organized!", name: "Emily Davis", role: "Business Coach", photo: "/testimonials/person3.jpg" }
  ];

  return (
    <div className="font-sans text-gray-800">
      {/* Header */}
      <header className="fixed w-full bg-white shadow-md z-50">
        <div className="flex justify-between items-center p-6 max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-cyan-500">Andy R. - Your Professional VA</h1>
          <nav className="hidden md:flex space-x-6">
            {[
              { href: "#about", label: "About Me" },
              { href: "#services", label: "Services" },
              { href: "#projects", label: "Works" },
              { href: "#testimonials", label: "Testimonials" },
              { href: "#pricing", label: "Pricing" },
            ].map((link) => (
              <a key={link.href} href={link.href} className="hover:text-cyan-500">
                {link.label}
              </a>
            ))}
            <a href="#contact"><Button className="bg-cyan-500 text-white rounded-full">Contact</Button></a>
          </nav>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white shadow-lg p-4 space-y-4 text-center">
            {[
              { href: "#about", label: "About Me" },
              { href: "#services", label: "Services" },
              { href: "#projects", label: "Works" },
              { href: "#testimonials", label: "Testimonials" },
              { href: "#pricing", label: "Pricing" },
            ].map((link) => (
              <a key={link.href} href={link.href} className="block text-lg hover:text-cyan-500">
                {link.label}
              </a>
            ))}
            <a href="#contact">
              <Button className="bg-cyan-500 text-white rounded-full w-full">Contact</Button>
            </a>
          </div>
        )}
      </header>

      {/* Hero Section with Photo */}
      <section className="py-32 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="text-center md:text-left">
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-bold text-cyan-600">
              Simplify, Automate, Scale
            </motion.h2>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-4 text-lg">
              Leave Virtual Assistance to Me
            </motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-2 max-w-xl">
              With 4+ years of experience supporting businesses with admin tasks, email management, social media scheduling, and project coordination, I deliver solutions that make your business run smoothly.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
              <Button className="mt-6 bg-cyan-500 text-white rounded-full">View Portfolio</Button>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="flex justify-center">
            <img src="/my-photo.jpg" alt="My Photo" className="w-64 h-64 rounded-full object-cover shadow-lg" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 text-center max-w-3xl mx-auto">
        <h3 className="text-3xl font-bold mb-4">I love creating solutions that are effective and seamless</h3>
        <p>
          As a Virtual Assistant, I specialize in helping businesses stay organized and efficient.
          I have worked with digital marketers, real estate professionals, coaches, and startups
          worldwide.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-gray-50 text-center">
        <h3 className="text-2xl font-bold mb-8">My Services</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {["Email Management", "Calendar Scheduling", "Social Media Assistance"].map((service) => (
            <motion.div key={service} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
              <Card className="p-6 hover:shadow-xl transition">
                <CardContent>
                  <h4 className="text-lg font-semibold mb-2">{service}</h4>
                  <p className="text-gray-600">Professional support to keep your business running smoothly.</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 text-center">
        <h3 className="text-2xl font-bold mb-8">Latest Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {sampleProjects.map((proj) => (
            <motion.div key={proj.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
              <Card className="shadow-lg rounded-2xl overflow-hidden">
                <CardContent>
                  <img src={proj.image} alt={proj.title} className="w-full h-40 object-cover" />
                  <p className="mt-2 font-medium">{proj.title}</p>
                  <p className="text-sm text-gray-600">{proj.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 bg-gray-50 text-center">
        <h3 className="text-2xl font-bold mb-8">Pricing & Packages</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            { plan: "Basic", price: "$300/mo", features: ["Email Support", "Scheduling", "2 Hrs/Day"] },
            { plan: "Pro", price: "$600/mo", features: ["Social Media Help", "Calendar Mgmt", "4 Hrs/Day"] },
            { plan: "Premium", price: "$1000/mo", features: ["Full VA Support", "Custom Tasks", "8 Hrs/Day"] },
          ].map((pkg) => (
            <motion.div key={pkg.plan} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
              <Card className="p-6 shadow-lg">
                <CardContent>
                  <h4 className="text-xl font-bold mb-2">{pkg.plan}</h4>
                  <p className="text-2xl text-cyan-500 font-bold mb-4">{pkg.price}</p>
                  <ul className="space-y-2">
                    {pkg.features.map((f) => (
                      <li key={f}>✅ {f}</li>
                    ))}
                  </ul>
                  <Button className="mt-4 bg-cyan-500 text-white rounded-full">Choose Plan</Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 text-center max-w-6xl mx-auto">
        <h3 className="text-2xl font-bold mb-10">What my clients are saying</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
              <Card className="p-6 shadow-lg flex flex-col items-center text-center">
                <CardContent>
                  <img src={t.photo} alt={t.name} className="w-20 h-20 rounded-full object-cover mx-auto mb-4" />
                  <p className="italic mb-4">“{t.quote}”</p>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-sm text-gray-600">{t.role}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-cyan-50 text-center">
        <h3 className="text-2xl font-bold mb-6">Let's Work Together!</h3>
        <form className="max-w-lg mx-auto space-y-4">
          <input type="text" placeholder="Your Name" className="w-full p-3 border rounded" />
          <input type="email" placeholder="Your Email" className="w-full p-3 border rounded" />
          <textarea placeholder="Your Message" className="w-full p-3 border rounded" rows="4"></textarea>
          <Button className="bg-cyan-500 text-white rounded-full w-full">Send Message</Button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-8">
        <p className="text-lg font-bold">Now that you know about me, let's focus on you!</p>
        <Button className="mt-4 bg-cyan-500 text-white rounded-full">Let's Connect</Button>
        <p className="mt-6 text-sm">© 2025 My VA Portfolio. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
