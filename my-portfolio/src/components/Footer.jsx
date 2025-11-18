import React from "react";

const Footer = () => {
  return (
    <footer className="py-6 bg-gray-950 text-center text-gray-500 border-t border-gray-800">
      © {new Date().getFullYear()} Your Name. All rights reserved.
    </footer>
  );
};

export default Footer;
