import { FaLinkedinIn, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-8 pb-10">
      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

        <p className="text-white/40 text-sm">
          © 2026 Mossad Triviandono. All rights reserved.
        </p>

        <div className="flex items-center gap-5">

          <a
            href="https://linkedin.com/in/moussadtriviandono"
            target="_blank"
            rel="noopener noreferrer"
            className="
              text-white/40
              hover:text-white
              transition
            "
          >
            <FaLinkedinIn size={18} />
          </a>

          <a
            href="https://github.com/mossad-tr"
            target="_blank"
            rel="noopener noreferrer"
            className="
              text-white/40
              hover:text-white
              transition
            "
          >
            <FaGithub size={18} />
          </a>

        </div>

      </div>
    </footer>
  );
}