import styles from './Footer.module.css'

export default function Footer(){
    const date = new Date();
    const month = date.getMonth()
    return (
        <div className={styles.creator}>
            <p>Made with &nbsp;</p>
            <span className={styles.animate}>❤️</span>
            <p className='copyright'>&nbsp; by &copy; Sudip Shrestha, 2026.{month+1}</p>
        </div>
    );
}
