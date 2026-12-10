import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={styles.wrap}>
          <p>Developer: quietinst</p>
          <p>
            Contact us:{' '}
            <a href="mailto:quietinst@gmail.com">quietinst@gmail.com</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
