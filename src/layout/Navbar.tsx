import logo from "@/assets/images/logo-web.png";

const navLinks = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
];

export const Navbar = () => {
    return (
<header className="fixed inset-x-0 top-0 z-50 py-5
    bg-background
    supports-backdrop-filter:bg-background/70
    supports-backdrop-filter:backdrop-blur-xl
    border-b border-border/40">
            <nav className="container mx-auto flex items-center justify-between gap-2 px-4 md:px-6">
                <a href="#home" aria-label="Sascha Acher - Home">
                    <img
                        src={logo}
                        alt="Sascha Acher"
                        className="h-10 w-auto"
                    />
                </a>

                <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
                    {navLinks.map((link) => (
                        <a
                            href={link.href}
                            key={link.href}
                            className="rounded-full px-2 md:px-4 py-2 text-sm
                                text-muted-foreground
                                transition-colors duration-200
                                hover:bg-surface
                                hover:text-primary"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* CTA */}
                <a
                    href="#contact"
                    className="rounded-full bg-primary text-primary-foreground
                    px-4 py-2 text-sm font-medium whitespace-nowrap
                    hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25"
                >
                    Contact me
                </a>
            </nav>
        </header>
    );
};
