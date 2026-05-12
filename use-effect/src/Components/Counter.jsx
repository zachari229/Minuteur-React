import { useEffect, useState } from 'react';
import style from './counter.module.css'

const Counter = () => {
    const [count, setCount] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    console.log(isRunning);

    useEffect(() => {
        let interval;
        if (isRunning) {
             
            //Demarer le compteur
        interval= setInterval (() => {

            setCount((prevCount) => prevCount + 1);
        }, 1000);
        console.log('compteur demarer');
        } 
        //Arreter le compteur
        return () => {
            clearInterval(interval);
            console.log('compteur arreter');
        }; 
        
    }, [isRunning]);
    const toggleCounter = () => {
        setIsRunning(!isRunning);
    }

    //Fonction pour formater le temps en heures, minutes et secondes
    const formatTime = (seconds) => { 
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainingSeconds = seconds % 60;
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
    };
const resetCounter = () => {
    setCount(0);
    setIsRunning(false);
};
    return (
       <div className={style.counterContainer}>
        <div className={`${style.statut} ${isRunning ? style.statutColorGreen : style.statutColorRed}`}>
            {isRunning ? 'Actif' : 'Inactif'}
        </div>

        <h1 className={style.title}>Minuteur</h1>
        <div className={style.display}>
            <span className={`${style.count} ${isRunning ? style.countColorGreen : style.countColorRed}`}>
                {formatTime(count)}</span>
        </div>

        <div className={style.buttonsContainer}>
            <button
  className={`${style.button} ${isRunning ? style.buttonColorRed : style.buttonColorGreen}`}
  onClick={() => toggleCounter()}
>
    {isRunning ? 'Arrêter' : 'Démarrer'}
</button>

<button className={`${style.button} ${style.buttonColorReset}`}
onClick={resetCounter}>
    Reset
</button>
        </div>
       </div>
    );
};

export default Counter;