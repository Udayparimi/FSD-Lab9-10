import "./globals.css";
import Navbar from "../components/Navbar.jsx";

export const metadata = {
  title: "Hotel Payment Tracker",
  description:
    "A modern dashboard to manage hotel payments, customer information, revenue reports and booking analytics.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-base text-[#F5E6C8]">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
