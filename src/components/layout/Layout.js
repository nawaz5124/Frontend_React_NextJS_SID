import '@utils/logger'; // Automatically applies global logging
import Header from "./Header"; // Header component
import Footer from "./Footer"; // Footer component

export default function Layout({ children }) {
  //console.log("Rendering Layout"); // This will now also be logged in the file

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header Section */}
      <Header />
      {/* Main Content */}
      <main className="flex-1">{children}</main>
      {/* Footer Section */}
      <Footer />
    </div>
  );
}