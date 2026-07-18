import { Github, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Movies", to: "/movies" },
  { label: "Shows", to: "/series" },
  { label: "Genres", to: "/genres" },
];

export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-950 mt-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 md:px-12 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          <div>
            <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 sm:flex-col sm:gap-y-2">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-neutral-400 hover:text-white transition"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">
              Connect with Me
            </h3>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/___slmn/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/slmn-lfrs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/slmn-lf/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white transition"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">
              This website is still under development.
            </h3>
            <h1 className="text-xs text-neutral-500 leading-relaxed font-normal">
              <span className="text-neutral-400 font-medium">NOTE :</span>{" "}
              Gunakan Extension Ads Blocker atau Browser yang mempunyai ads
              blocker untuk mengurangi iklan dari pihak ketiga <br />{" "}
              <span className="text-neutral-400 font-medium">
                seperti Brave.
              </span>{" "}
            </h1>
          </div>
        </div>
      </div>
      <div className="border-t border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 md:px-12 py-4">
          <p className="text-xs text-neutral-600 text-center leading-relaxed px-2">
            All video content is sourced from third-party servers and is not
            hosted on this server.
          </p>
        </div>
      </div>
    </footer>
  );
}
