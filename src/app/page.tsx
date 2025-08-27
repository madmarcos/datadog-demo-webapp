'use client';

import styles from "./page.module.css";
import { useState, CSSProperties} from "react";
import { MoonLoader } from "react-spinners";

const GENERATE_ERROR = 6;
const override: CSSProperties = {
  display: "block",
  margin: "0 auto",
  borderColor: "red",
};

export default function Home() {
  const [message, setMessage] = useState<string>("")
  const [reactDelay, setReactDelay] = useState<number>(0)
  const [reactDelayLabel, setReactDelayLabel] = useState<string>("React delay 0s")
  const [nextDelay, setNextDelay] = useState<number>(0)
  const [nextDelayLabel, setNextDelayLabel] = useState<string>("NextJS delay 0s")
  const [pythonDelay, setPythonDelay] = useState<number>(0)
  const [pythonDelayLabel, setPythonDelayLabel] = useState<string>("Python delay 0s")
  const [dbDelay, setDBDelay] = useState<number>(0)
  const [dbDelayLabel, setDBDelayLabel] = useState<string>("DB delay 0s")
  const [loading, setLoading] = useState(false);
  const [color, setColor] = useState("#ffffff");

  const onReactDelayChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newDelay = parseInt(event.target.value, 10)
    if(newDelay === GENERATE_ERROR) {
      setReactDelayLabel(`React will cause an error`);
    } else {
      setReactDelayLabel(`React delay ${newDelay}s`);
    }
    setReactDelay(newDelay);
  };

  const onNextDelayChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newDelay = parseInt(event.target.value, 10)
    if(newDelay === GENERATE_ERROR) {
      setNextDelayLabel(`NextJs will cause an error`);
    } else {
      setNextDelayLabel(`NextJs delay ${newDelay}s`);
    }
    setNextDelay(newDelay);
  };

  const onPythonDelayChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newDelay = parseInt(event.target.value, 10)
    if(newDelay === GENERATE_ERROR) {
      setPythonDelayLabel(`Python will cause an error`);
    } else {
      setPythonDelayLabel(`Python delay ${newDelay}s`);
    }
    setPythonDelay(newDelay);
  };

  const onDBDelayChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newDelay = parseInt(event.target.value, 10)
    if(newDelay === GENERATE_ERROR) {
      setDBDelayLabel(`DB will cause an error`);
    } else {
      setDBDelayLabel(`DB delay ${newDelay}s`);
    }
    setDBDelay(newDelay);
  };

  const getMagicMessage = async() => {
    const response = await fetch(`/api/magic?nextDelay=${nextDelay}&pythonDelay=${pythonDelay}&dbDelay=${dbDelay}`);
    if(!response.ok) {
      console.error(`fetch error!`);
      setMessage("Error!");
      setLoading(false);
      return;
    }
    const data = await response.json();
    setMessage(data.message);
    setLoading(false);
  }

  const doFetch = () => {
    setLoading(true);
    setMessage("");
    if(reactDelay === GENERATE_ERROR) {
      setLoading(false);
      setMessage("Error!");
      throw new Error("React error!");
    } else {
      setTimeout(getMagicMessage, reactDelay * 1000);
    }
  }
  
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.ctas}>
          <span>Secret message:</span>
          <span className={styles.slider_label}>{message}</span>
        </div>

        {/* <div>
          <input 
            type="range" 
            id="react_delay" 
            name="react_delay" 
            min="0" 
            max="6" 
            defaultValue={reactDelay}
            onChange={onReactDelayChange}
          />
          <label className={styles.slider_label} htmlFor="react_delay">{reactDelayLabel}</label>
        </div> */}

        <div>
          <input 
            type="range" 
            id="next_delay" 
            name="next_delay" 
            min="0" 
            max="6" 
            defaultValue={nextDelay}
            onChange={onNextDelayChange}
          />
          <label className={styles.slider_label} htmlFor="next_delay">{nextDelayLabel}</label>
        </div>

        <div>
          <input 
            type="range" 
            id="python_delay" 
            name="python_delay" 
            min="0" 
            max="6" 
            defaultValue={pythonDelay}
            onChange={onPythonDelayChange}
          />
          <label className={styles.slider_label} htmlFor="python_delay">{pythonDelayLabel}</label>
        </div>

        <div>
          <input 
            type="range" 
            id="db_delay" 
            name="db_delay" 
            min="0" 
            max="6" 
            defaultValue={dbDelay}
            onChange={onDBDelayChange}
          />
          <label className={styles.slider_label} htmlFor="db_delay">{dbDelayLabel}</label>
        </div>

        <button onClick={() => {
          doFetch();
        }}>
          Get secret message
        </button>
      </main>

      <MoonLoader
        color={color}
        loading={loading}
        cssOverride={override}
        size={150}
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    </div>
  );
}
