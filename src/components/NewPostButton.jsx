import classes from './NewPostButton.module.css';
import { useState } from "react";

export default function NewPostButton({ onClick }) {
    const [posts, setPosts] = useState([]);
    return (
        <>
            <div className={classes.dodajNowyPost}>
                <button className={classes.przyciskDodaj} onClick={onClick}>Dodaj nowy post</button>
            </div>
        </>
    );
}