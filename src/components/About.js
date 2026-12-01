import { useState, useEffect } from "react";
import styles from "./About.module.css";

export default function About({ now, darkMode }){
    const [showIntro, setShowIntro] = useState(true);
    const [deleteView, setDeleteView] = useState(false);
    useEffect(()=>{
        if(now){
            const timer = setTimeout(() => {
                setShowIntro(false);
            }, 6500);
            const deleteTimer = setTimeout(() => {
                setDeleteView(true);
            }, 8000);
            return ()=>{
                clearTimeout(timer);
                clearTimeout(deleteTimer);
            };
        }
    }, [now]);
    return(
        <header>
            <div className={styles.head}>
                {!deleteView && 
                    <div className={`${darkMode? styles.darkIntro: styles.intro} ${showIntro ? styles.fadeIn : styles.fadeOut}`}>
                        <h1>Hi!!</h1>
                        <p>I am <b>Sudip Shrestha.</b></p>
                        <p>an AI/ML engineer from <strong>Kathmandu, Nepal.</strong></p>
                    </div>
                }
                <div className={styles.more}>
                    <p>
                        I believe that AI is my life's work and I like to work on creating smart systems,
                        automate boring & repetitive tasks so that much of the human endeavour is
                        spent on meaningful things. I dream of working on AGI one day. Till then we
                        keep walking our journey!
                    </p>
                </div>
            </div>
        </header>
    )
}