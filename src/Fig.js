//this will be a placeholder for my puppet artwork
import { useState, useEffect } from "react";

export default function Fig({ triggerTalk, resetSignal }) {
        //<div className="fig-placeholder">
        //    {/*Placeholde for Fig's sprites */}
        //    <p>𐔌՞ ܸ.ˬ.ܸ՞𐦯</p>
        //    <p>[Fig Appearance!]</p>
        //    <p>This will be a graphic element later on!</p>
        //</div>
        
    const [figImage, setFigImage] = useState("/fig_mouthclosed.png");
    const [isTalking, setIsTalking] = useState(false);

    useEffect(() => {
        if (triggerTalk) {
        setIsTalking(true);
        }
    }, [triggerTalk]);

    useEffect(() => {
        if (resetSignal) {
        setIsTalking(false);
        setFigImage("/fig_mouthclosed.png");
        }
    }, [resetSignal]);

    useEffect(() => {
        if (!isTalking) return;

        let isOpen = false;
        let count = 0;

        const interval = setInterval(() => {
        isOpen = !isOpen;
        setFigImage(isOpen ? "/fig_mouthopen.png" : "/fig_mouthclosed.png");
        count++;

        if (count >= 10) {
            clearInterval(interval);
            setIsTalking(false);
            setFigImage("/fig_mouthclosed.png");
        }
        }, 300);

        return () => clearInterval(interval);
    }, [isTalking]);

    return (
        <div className="fig-stage">
        <div className="fig-spotlight"></div>
        <img src={figImage} alt="Fig" className="fig-img" />
        </div>
    );
}