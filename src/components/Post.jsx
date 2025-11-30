import classes from './Post.module.css';

export default function Post({author, body, date}) {
    return (
        <section>
            <div className={classes.post}>
                <div className={classes.postHeader}>
                    <p>{author}</p>
                    <p>{date}</p>
                </div>
                <div className={classes.postBody}>
                    <p>{body}</p>
                </div>
            </div>
        </section>
    )
}