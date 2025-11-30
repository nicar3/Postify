import classes from './Header.module.css';

export default function Header() {
    return (
        <header>
            <div className={classes.headerMain}>
                <h1>Postify</h1>
            </div>
        </header>
    )
}