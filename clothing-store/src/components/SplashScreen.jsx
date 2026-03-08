import { useState, useEffect } from 'react';
import './SplashScreen.css';

export default function SplashScreen({ onComplete }) {
  const [stage, setStage] = useState('enter');

  useEffect(() => {
    const timer1 = setTimeout(() => setStage('transition'), 2000);
    const timer2 = setTimeout(() => setStage('exit'), 3500);
    const timer3 = setTimeout(() => onComplete(), 4500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <div className={`splash-screen ${stage}`}>
      <div className="splash-content">
        <h1 className="splash-main">First Rain</h1>
        <p className="splash-subtitle">ಮುಂಗಾರು ಮಳೆ</p>
        <div className="splash-drops">
          <span className="drop">💧</span>
          <span className="drop">💧</span>
          <span className="drop">💧</span>
        </div>
      </div>
    </div>
  );
}
