import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Bed,
  Bath,
  MapPin,
  Square,
  X,
  DollarSign,
  ExternalLink,
} from "lucide-react";

/* -------------------- DATA (15 CARDS) -------------------- */

const projects = Array.from({ length: 15 }).map((_, i) => ({
  id: i + 1,
  name: `Luxury Property ${i + 1}`,
  description:
    "Beautifully designed modern property with premium amenities and excellent connectivity.",
  image:
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2940",
  location: `Prime Area Sector ${i + 1}`,
  beds: 2 + (i % 3),
  baths: 1 + (i % 2),
  size: 900 + i * 120,
  link: "https://maps.app.goo.gl/listing",
}));

/* -------------------- SMALL COMPONENT -------------------- */

const Stat = ({ Icon, value, label }) => (
  <div className="flex items-center gap-2 text-sm">
    <Icon size={18} className="text-blue-500" />
    <span className="font-semibold text-gray-700">{value}</span>
    <span className="text-gray-500 hidden sm:inline">{label}</span>
  </div>
);

/* -------------------- CARD -------------------- */

const ProjectCard = ({ project, onOpen }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onClick={() => onOpen(project)}
      className={`cursor-pointer bg-gray-50 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div className="relative h-48">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2 truncate">
          {project.name}
        </h3>

        <div className="flex items-center text-gray-600 mb-3 text-sm">
          <MapPin size={16} className="mr-1 text-red-500" />
          {project.location}
        </div>

        <div className="flex justify-between border-t pt-3">
          <Stat Icon={Bed} value={project.beds} label="Beds" />
          <Stat Icon={Bath} value={project.baths} label="Baths" />
          <Stat Icon={Square} value={project.size} label="sqft" />
        </div>
      </div>
    </div>
  );
};

/* -------------------- MODAL -------------------- */

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center px-4 z-[9999]">
      <div className="relative bg-gray-50 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 left-4 px-3 py-1.5 bg-white rounded-full shadow hover:bg-gray-100"
        >
          ← Back
        </button>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white rounded-full shadow hover:bg-gray-100"
        >
          <X size={20} />
        </button>

        <img
          src={project.image}
          alt={project.name}
          className="w-full h-64 sm:h-80 object-cover rounded-t-xl"
        />

        <div className="p-6 sm:p-8">
          <h2 className="text-3xl font-bold mb-2">{project.name}</h2>

          <div className="flex items-center text-gray-700 mb-6">
            <MapPin size={18} className="mr-2 text-red-500" />
            {project.location}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-blue-50 p-4 rounded-lg mb-6">
            <Stat Icon={Bed} value={project.beds} label="Beds" />
            <Stat Icon={Bath} value={project.baths} label="Baths" />
            <Stat Icon={Square} value={project.size} label="Sq Ft" />
            <Stat Icon={DollarSign} value="—" label="Price" />
          </div>

          <p className="text-gray-600 mb-6">{project.description}</p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={`mailto:inquiry@realestate.com?subject=${project.name}`}
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg text-center font-semibold hover:bg-blue-700"
            >
              Request Viewing
            </a>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-gray-200 py-3 rounded-lg text-center font-semibold hover:bg-gray-300"
            >
              View on Map
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------- MAIN -------------------- */

export default function Projects() {
  const [selected, setSelected] = useState(null);

  const open = useCallback((project) => setSelected(project), []);
  const close = useCallback(() => setSelected(null), []);

  return (
    <section className="bg-white pt-32 pb-24 px-6">
      {/* 👇 Added extra gap here */}
      <h2 className="text-4xl font-extrabold text-center mb-20">
        Featured <span className="text-amber-600">Real Estate</span> Listings
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={open} />
        ))}
      </div>

      {selected && <ProjectModal project={selected} onClose={close} />}
    </section>
  );
}
