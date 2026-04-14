import { useState } from 'react';
import styles from './app.module.css';
import data from './data.json';

export const App = () => {
    const [steps, setSteps] = useState(Array.isArray(data) ? data : data.Step);
    const [activeIndex, setActiveIndex] = useState(0);
    const currentStep = steps[activeIndex];
    const isFirstStep = activeIndex === 0;
    const isLastStep = activeIndex === steps.length - 1;

    const nextClick = () => {
        if (!isLastStep) {
            setActiveIndex(activeIndex + 1);
        }
    };
    const prevClick = () => {
        if (!isFirstStep) {
            setActiveIndex(activeIndex - 1);
        }
    };
    const resetClick = () => {
        setActiveIndex(0);
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1>Инструкция по готовке пельменей</h1>
                <div className={styles.steps}>
                    <div className={styles['steps-content']}>
                        {currentStep ? currentStep.content : 'Нет данных'}
                    </div>

                    <ul className={styles['steps-list']}>
                        {steps.map((step, index) => {
                            let className = styles['steps-item'];
                            if (index <= activeIndex) {
                                className += ' ' + styles.done;
                            }
                            if (index === activeIndex) {
                                className += ' ' + styles.active;
                            }
                            return (
                                <li key={steps.id || index} className={className}>
                                    <button
                                        className={styles['steps-item-button']}
                                        onClick={() => setActiveIndex(index)}
                                    >
                                        {index + 1}
                                    </button>
                                    {step.title}
                                </li>
                            );
                        })}
                    </ul>

                    <div className={styles['buttons-container']}>
                        <button
                            className={styles.button}
                            onClick={prevClick}
                            disabled={isFirstStep}
                        >
                            Назад
                        </button>
                        {!isLastStep ? (
                            <button className={styles.button} onClick={nextClick}>
                                Далее
                            </button>
                        ) : (
                            <button className={styles.button} onClick={resetClick}>
                                Начать сначала
                            </button>
                        )}
                        ;
                    </div>
                </div>
            </div>
        </div>
    );
};
