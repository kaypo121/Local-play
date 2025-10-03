
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 mt-12">
      <div className="container mx-auto py-4 px-4 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} LocalPlay Ghana. All rights reserved. For the community, by the community.
      </div>
    </footer>
  );
};

export default Footer;
