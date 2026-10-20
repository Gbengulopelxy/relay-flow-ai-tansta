import { Link } from "@/lib/router-compat";

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] py-12 border-t border-white/10 text-center">
      <div className="container mx-auto px-4">
        <img
          src="https://vibe.filesafe.space/1775934324256015086/attachments/81a92daf-b0fa-4819-a432-06d32819f3bc.png"
          alt="Relay Flow AI Logo"
          className="h-24 md:h-32 w-auto mx-auto mb-8 object-contain rounded-lg shadow-lg"
        />

        <p className="text-gray-400">
          © {new Date().getFullYear()} Relay Flow AI. All rights reserved.{" "}
          <Link
            to="/contact"
            className="text-primary hover:underline font-medium"
          >
            Contact Us
          </Link>{" "}
          |{" "}
          <Link
            to="/privacy-policy"
            className="text-primary hover:underline font-medium"
          >
            Privacy Policy
          </Link>
        </p>
      </div>
    </footer>
  );
}
