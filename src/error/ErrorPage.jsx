import { Link } from "react-router";
import styles from "../styles/ErrorPage.module.css";

const ErrorPage = () => {

  return (
    <div className={styles.errorContainer}>
      <h1>Oops!</h1>

      <h2>Something went wrong.</h2>

      <p>Sorry! An unexpected error occurred.</p>

      <Link to="/" className={styles.homeButton}>
        Back to Home
      </Link>
    </div>
  );
};

export default ErrorPage;
