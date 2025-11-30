import { useState } from "react";
import classes from './PostsList.module.css';
import NewPostButton from './NewPostButton.jsx';
import Post from './Post';
import NewPost from './NewPost';
import Modal from './Modal';

export default function PostsList() {
    const [modalIsVisible, setModalIsVisible] = useState(false);
    const [posts, setPosts] = useState([]);

    function modalHandler() {
        setModalIsVisible(!modalIsVisible);
    }

    function addPostHandler(postData) {
        setPosts((prev) => [postData, ...prev]);
        console.log(posts);
    }

    return (
        <div className={classes.postListBody}>
            <NewPostButton onClick={modalHandler}/>
            {modalIsVisible && (
                <Modal onClose={modalHandler}>
                    <NewPost onCancel={modalHandler} onAddPost={addPostHandler}/>
                </Modal>
            )}
            <div className={classes.postsListBody}>
                {posts.length === 0 && <p style={{color: "gray"}}>Nie ma żadnego postu</p>}
                {posts.map((p) => (
                    <Post key={p.id} author={p.author} body={p.body} date={p.createdAt}/>
                ))}
            </div>
        </div>
    )
}