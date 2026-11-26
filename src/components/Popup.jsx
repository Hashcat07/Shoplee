
import { useEffect } from "react";
import styles from "../styles/Popup.module.css";

const SuccessPopup = ({ message, onClose }) => {

    useEffect(() => {
        if (!message) {
            return;
        }

        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => clearTimeout(timer);

    }, [message, onClose]);

    if (!message) {
        return null;
    }

    return (
        <div className={styles.popup} role="status">
            <span className={styles.icon}>✓</span>
            <p>{message}</p>

            <button onClick={onClose}>
                x
            </button>
        </div>
    );
};

export default SuccessPopup;
