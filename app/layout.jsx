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
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-base text-[#F5E6C8]">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
