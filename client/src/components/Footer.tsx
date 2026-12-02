import { Link } from "wouter";
import { ArrowUp } from "lucide-react";
import { SITE } from "@/data/site";
import { scrollToPosition } from "@/lib/smoothScroll";

export function Footer() {
  return (
    <footer className="studio-dark-section py-14 px-4 sm:px-6 lg:px-10 text-sm">
      <div className="container mx-auto max-w-6xl 2xl:max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* WORK */}
          <div className="md:col-span-6">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#9aa6b4] mb-4">
              WORK
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 text-[#dce3eb]">
              <Link href="/web-development" className="hover:text-white transition-colors">
                Web Development
              </Link>
              <Link href="/video-editing" className="hover:text-white transition-colors">
                Video Editing
              </Link>
              <Link href="/thumbnail-design" className="hover:text-white transition-colors">
                Graphic Design
              </Link>
              <Link href="/colabs" className="hover:text-white transition-colors">
                Colabs &amp; Servers
              </Link>
              <Link href="/portfolio" className="hover:text-white transition-colors">
                All Projects
              </Link>
            </div>
          </div>

          {/* NAVIGATE */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#9aa6b4] mb-4">
              NAVIGATE
            </h4>
            <ul className="space-y-2.5 text-[#dce3eb]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    sessionStorage.removeItem("scrollToSection");
                    window.location.assign("/");
                  }}
                  className="hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  My story
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white transition-colors">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* STATUS */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#9aa6b4] mb-4">
              STATUS
            </h4>
            <ul className="space-y-2.5 text-[#dce3eb]">
              <li>Available for work</li>
              <li>Remote-first, worldwide</li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.phoneHref} className="hover:text-white transition-colors">
                  {SITE.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9aa6b4]">
          <p>
            &copy; {new Date().getFullYear()} {SITE.owner}. Designed and built by{" "}
            {SITE.owner} ({SITE.brand}).
          </p>

          <button
            type="button"
            onClick={() => scrollToPosition(0)}
            className="inline-flex items-center gap-1.5 text-[#d5dde6] hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
