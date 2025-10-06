import React from "react";
import css from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>Developer: Nik Shyshko</p>
          <p>
            Contact us:
            <a href='mailto:nshishko@gmail.com'>nshishko@gmail.com</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
