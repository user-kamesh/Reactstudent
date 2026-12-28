import styles from './Course.module.css';

const course1="FrontEnd-Development";
const course2="BackEnd-Development";
const course3="FullStack-Development";
const course4="DataScience";
const course5="MachineLearning";
const course6="ArtificialIntelligence";

function Course(){
    return(
<div className={styles.course}>

    <div className={styles.one}>
        <h4>{course1}</h4>
       <button className={styles.button}>Register</button>
    </div>

    <div className={styles.one}>
        <h4>{course2}</h4>
    <button className={styles.button}>Register</button>
    </div>

    <div className={styles.one}>
        <h4>{course3}</h4>
    <button className={styles.button}>Register</button>
    </div>

    <div className={styles.one}>
        <h4>{course4}</h4>
    <button className={styles.button}>Register</button>
    </div>

    <div className={styles.one}>
        <h4>{course5}</h4>
    <button className={styles.button}>Register</button>
    </div>

    <div className={styles.one}>
        <h4>{course6}</h4>
    <button className={styles.button}>Register</button>
    </div>

    

</div>
    );
}
export default Course