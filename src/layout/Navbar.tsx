import logo from "@/assets/images/logo-web.png";
import { Button } from "@/components/Button";

const navLinks = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#casestudies", label: "Case Studies" },
    { href: "#experience", label: "Experience" },
    { href: "#testimonials", label: "Testimonials" },
];

export const Navbar = () => {
    return (
        <header className="fixed inset-x-0 top-0 z-50 bg-transparent py-5">
            <nav className="container mx-auto flex items-center justify-between px-6">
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
                            className="rounded-full px-4 py-2 text-sm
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
                <div><Button size="sm">Contact me</Button></div>
            </nav>
        </header>
    );
};
