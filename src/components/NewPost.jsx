import { useState } from "react";
import classes from './NewPost.module.css';

export default function NewPost({ onCancel, onAddPost }) {
    const [enteredAuthor, setEnteredAuthor] = useState('');
    const [enteredBody, setEnteredBody] = useState('');

    function sumbitHandler(e) {
        e.preventDefault();

        const postData = {
            author: enteredAuthor,
            body: enteredBody,
            id: Date.now().toString(),
            createdAt: new Date().toLocaleString()
        }

        onAddPost(postData);

        setEnteredAuthor('');
        setEnteredBody('');

        onCancel();
    }

    return (
            <form className={classes.form} onSubmit={sumbitHandler}>
                <div className={classes.title}>
                    <h1>Dodaj nowy post</h1>
                </div>
                <div className={classes.inputs}>
                    <label htmlFor="author">Autor</label>
                    <input type="text" id="author" placeholder="Author" autoComplete="off" value={enteredAuthor} onChange={(e) => setEnteredAuthor(e.target.value)}/>
                </div>
                <div className={classes.inputs}>
                    <label htmlFor="postInfo">Treść postu</label>
                    <textarea type="text" id="postInfo" rows={3} placeholder="Text..." autoComplete="off" value={enteredBody} onChange={(e) => setEnteredBody(e.target.value)}/>
                </div>
                <div className={classes.actions}>
                    <button type="button" onClick={onCancel}>Anuluj</button>
                    <button>Zatwierdź</button>
                </div>
            </form>
    );
}