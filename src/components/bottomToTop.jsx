import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa"; // npm install react-icons
import "./ScrollToTop.css"; // We'll add some CSS for styling

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  // Show button when scrollY > 300px
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  };

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div className="scroll-to-top">
      {visible && (
        <button className="scroll-button" onClick={scrollToTop}>
          <FaArrowUp />
        </button>
      )}
    </div>
  );
};

export default ScrollToTop;
