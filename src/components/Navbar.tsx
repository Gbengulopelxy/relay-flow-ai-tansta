import { Link } from "@/lib/router-compat";
import { Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

export function Navbar() {
  const servicesList = [
    { name: "Missed Call Text Back", path: "/services/missed-call-text-back" },
    { name: "AI Voice Agent", path: "/services/ai-voice-agent" },
    { name: "Smart Website", path: "/services/smart-website" },
    { name: "Reputation Management", path: "/services/reputation-management" },
    {
      name: "Conversational Chat Bot",
      path: "/services/conversational-chat-bot",
    },
    { name: "Lead Reactivation", path: "/services/lead-reactivation" },
    {
      name: "Social Media Management",
      path: "/services/social-media-management",
    },
    { name: "Lead Generation", path: "/services/lead-generation" },
    { name: "Industries We Serve", path: "/services/industries-we-serve" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="py-4 px-4 md:px-8 max-w-7xl mx-auto flex items-center justify-between relative">
        <Link to="/" className="z-10 relative">
          <img
            src="https://images.leadconnectorhq.com/image/f_webp/q_85/r_200/u_https://assets.cdn.filesafe.space/lHSZcjx2K2lmZM8W6ft9/media/69cda79a1e81b8a20cc0b085.png"
            alt="Relay Flow AI logo"
            width={220}
            height={175}
            fetchPriority="high"
            className="h-28 md:h-32 w-auto"
          />
        </Link>

        <div className="hidden md:flex absolute inset-0 justify-center items-center pointer-events-none">
          <div className="flex items-center gap-8 pointer-events-auto">
            <Link
              to="/"
              className="text-foreground/80 hover:text-foreground font-medium transition-colors"
            >
              Home
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-foreground/80 hover:text-foreground font-medium transition-colors outline-none">
                Services <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-64">
                {servicesList.map((service) => (
                  <DropdownMenuItem key={service.name} asChild>
                    <Link to={service.path} className="w-full cursor-pointer">
                      {service.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              to="/faq"
              className="text-foreground/80 hover:text-foreground font-medium transition-colors"
            >
              FAQ
            </Link>
            <Link
              to="/revenue-calculator"
              className="text-foreground/80 hover:text-foreground font-medium transition-colors"
            >
              Calculator
            </Link>
            <Link
              to="/blog"
              className="text-foreground/80 hover:text-foreground font-medium transition-colors"
            >
              Blog
            </Link>
            <Link
              to="/contact"
              className="text-foreground/80 hover:text-foreground font-medium transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div className="md:hidden z-10 relative">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                className="h-12 w-12 rounded-lg text-foreground hover:bg-muted/60 active:scale-95 transition-transform"
              >
                <Menu className="h-8 w-8" strokeWidth={2.25} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="overflow-y-auto">
              <div className="flex flex-col gap-6 mt-12">
                <Link
                  to="/"
                  className="text-lg font-medium text-foreground/80 hover:text-foreground"
                >
                  Home
                </Link>

                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full text-lg font-medium text-foreground/80 hover:text-foreground">
                    Services <ChevronDown className="h-5 w-5" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pl-4 mt-4 flex flex-col gap-4">
                    {servicesList.map((service) => (
                      <Link
                        key={service.name}
                        to={service.path}
                        className="text-base text-foreground/70 hover:text-foreground"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </CollapsibleContent>
                </Collapsible>

                <Link
                  to="/faq"
                  className="text-lg font-medium text-foreground/80 hover:text-foreground"
                >
                  FAQ
                </Link>
                <Link
                  to="/revenue-calculator"
                  className="text-lg font-medium text-foreground/80 hover:text-foreground"
                >
                  Calculator
                </Link>
                <Link
                  to="/blog"
                  className="text-lg font-medium text-foreground/80 hover:text-foreground"
                >
                  Blog
                </Link>
                <Link
                  to="/contact"
                  className="text-lg font-medium text-foreground/80 hover:text-foreground"
                >
                  Contact Us
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
