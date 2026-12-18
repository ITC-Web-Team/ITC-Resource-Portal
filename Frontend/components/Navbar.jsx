import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { FIND_YOUR_TEAM_URL } from "../js/findYourTeamLink";
import { SERVER_ORIGIN } from "../js/apiClient";
import BrandLockup from "./BrandLockup";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Explore", to: "/explore" },
  { label: "Tech Teams", to: "/tech-teams" },
  { label: "How it works", to: "/", scrollTo: "how-it-works" },
  { label: "Find Team", href: FIND_YOUR_TEAM_URL },
];

const linkClass = "transition-colors hover:text-white";

/**
 * Single navbar shared by every user-facing page.
 * Desktop: logo | links | profile (+ logout on /profile).
 * Mobile: logo | hamburger, links collapse into a dropdown.
 */
export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Reuse the current SSO session: if it belongs to an admin, show a
  // direct link to the dashboard (no second login needed).
  useEffect(() => {
    let cancelled = false;
    fetch(`${SERVER_ORIGIN}/accounts/check-admin/`, { credentials: "include" })
      .then((res) => (res.ok ? res.json() : { is_admin: false }))
      .then((data) => !cancelled && setIsAdmin(Boolean(data.is_admin)))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const onProfile = location.pathname === "/profile";

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [location.pathname]);

  const goToSection = (id) => {
    setOpen(false);
    if (location.pathname === "/") {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  };

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      // Ends the Django session, not just the local data.
      await fetch(`${SERVER_ORIGIN}/accounts/logout/`, {
        method: "GET",
        credentials: "include",
      });
    } catch (err) {
      console.error("Logout API error:", err);
    } finally {
      ["access", "refresh", "token", "user"].forEach((k) =>
        localStorage.removeItem(k),
      );
      navigate("/", { replace: true });
    }
  };

  const renderLink = (link, extra = "") => {
    if (link.href) {
      return (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className={`${linkClass} ${extra}`}
        >
          {link.label}
        </a>
      );
    }
    if (link.scrollTo) {
      return (
        <button
          key={link.label}
          type="button"
          onClick={() => goToSection(link.scrollTo)}
          className={`${linkClass} ${extra}`}
        >
          {link.label}
        </button>
      );
    }
    return (
      <NavLink
        key={link.label}
        to={link.to}
        end
        className={({ isActive }) =>
          `${linkClass} ${extra} ${isActive ? "text-white" : ""}`
        }
      >
        {link.label}
      </NavLink>
    );
  };

  const profileBtn =
    "rounded-md border-2 border-[#FD6E59] px-5 py-2.5 text-center text-xs font-extrabold tracking-wide text-white transition-colors hover:bg-[#FD6E59]";
  const adminBtn =
    "rounded-md bg-gradient-to-r from-[#FC9D44] to-[#FD6E59] px-5 py-2.5 text-center text-xs font-extrabold tracking-wide text-white transition-transform hover:scale-[1.03]";
  const logoutBtn =
    "rounded-md border-2 border-red-500 px-5 py-2.5 text-xs font-extrabold tracking-wide text-red-500 transition-colors hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <header className="relative z-30">
      <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto] items-center gap-6 px-6 py-4 md:grid-cols-[1fr_auto_1fr] md:px-16">
        <Link to="/" className="justify-self-start transition-opacity hover:opacity-80">
          <BrandLockup />
        </Link>

        <nav className="hidden items-center gap-10 text-sm font-medium text-gray-300 md:flex">
          {navLinks.map((l) => renderLink(l))}
        </nav>

        <div className="hidden items-center justify-self-end gap-3 md:flex">
          <Link to="/profile" className={profileBtn}>
            MY PROFILE
          </Link>
          {isAdmin && (
            <Link to="/admin-dashboard" className={adminBtn}>
              ADMIN DASHBOARD
            </Link>
          )}
          {onProfile && (
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className={logoutBtn}
            >
              {loggingOut ? "LOGGING OUT..." : "LOGOUT"}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="justify-self-end rounded-md p-2 text-gray-200 hover:bg-white/10 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="absolute inset-x-4 top-full mt-2 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#111116]/95 p-5 text-sm font-medium text-gray-300 shadow-xl shadow-black/40 backdrop-blur-md md:hidden"
        >
          {navLinks.map((l) => renderLink(l, "py-1 text-left"))}
          <Link to="/profile" className={profileBtn}>
            MY PROFILE
          </Link>
          {isAdmin && (
            <Link to="/admin-dashboard" className={adminBtn}>
              ADMIN DASHBOARD
            </Link>
          )}
          {onProfile && (
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className={logoutBtn}
            >
              {loggingOut ? "LOGGING OUT..." : "LOGOUT"}
            </button>
          )}
        </div>
      )}
    </header>
  );
}
