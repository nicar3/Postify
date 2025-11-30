import classes from './Footer.module.css';

export default function Footer() {
    return (
      <footer>
          <div className={classes.footerMain}>
              <p>&#169;Postify</p>
          </div>
      </footer>
    );
}