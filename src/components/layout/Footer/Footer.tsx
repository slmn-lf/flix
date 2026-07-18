import { Link } from "react-router";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Movies", to: "/movies" },
  { label: "Shows", to: "/series" },
  { label: "Genres", to: "/genres" },
];

export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 md:px-12 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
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
              Pengembang
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed mb-3">
              Website ini masih dalam pengembangan oleh <br />
              <a
                href="https://www.instagram.com/___slmn/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-medium hover:underline"
              >
                ___slmn.lf
              </a>
            </p>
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
