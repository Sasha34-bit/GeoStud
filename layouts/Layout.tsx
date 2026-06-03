import { ReactNode, useState } from "react";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
  withHeroPadding?: boolean;
}

const Layout = ({ children, withHeroPadding = true }: LayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell min-h-screen text-white">
      <div className="flex min-h-screen">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between border-b border-[#3a3f46] p-4">
            <button
              onClick={() => setSidebarOpen((prev) => !prev)}
              className="text-[#f3f4f6]"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            </button>
            <div />
          </div>
          <main className={withHeroPadding ? "page-wrap" : undefined}>
            {children}
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Layout;
