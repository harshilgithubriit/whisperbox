import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="max-w-6xl mx-auto flex flex-col gap-3 sm:flex-row justify-between items-center py-4 px-5 text-sm text-gray-400 border-t border-neutral-800">
      {/* Brand */}
      <h3 className="text-2xl font-semibold tracking-tight text-white">
        WhisperBox
      </h3>

      {/* Ownership */}
      <div className="text-center leading-6">
        <p>
          © {new Date().getFullYear()}{" "}
          <b className="text-white">Harshil Mishra</b>
        </p>
        <p className="text-xs text-gray-500">
          Built with Next.js, MongoDB & NextAuth
        </p>
      </div>

      {/* Social Links */}
      <div className="flex items-center gap-4 text-xl">
        <a
          href="https://github.com/harshilgithubriit"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/harshil-mishra"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
      </div>
    </footer>
  );
};
