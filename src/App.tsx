import Index from "./routes/index";
import About from "./routes/about";
import Services from "./routes/services";
import Gallery from "./routes/gallery";
import Contact from "./routes/contact";

function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center bg-background px-4 text-center">
      <div>
        <h1 className="text-6xl font-bold text-foreground">404</h1>
        <p className="mt-3 text-muted-foreground">Page not found.</p>
        <a href="/" className="mt-6 inline-flex rounded-full px-5 py-3 font-semibold text-primary-foreground" style={{ background: "var(--gradient-gold)" }}>Go home</a>
      </div>
    </div>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";

  if (path === "/") return <Index />;
  if (path === "/about") return <About />;
  if (path === "/services") return <Services />;
  if (path === "/gallery") return <Gallery />;
  if (path === "/contact") return <Contact />;

  return <NotFound />;
}
