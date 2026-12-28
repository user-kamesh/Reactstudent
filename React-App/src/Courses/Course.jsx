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
        <p>$8.98</p>
        <h2>online</h2>
        <p>4weeks</p>
       <button className={styles.button}>Register</button>
    </div>

    <div className={styles.one}>
        <h4>{course2}</h4> <p>$6.98</p>
    <button className={styles.button}>Register</button>
    </div>

    <div className={styles.one}>
        <h4>{course3}</h4> <p>$8.98</p>
    <button className={styles.button}>Register</button>
    </div>

    <div className={styles.one}>
        <h4>{course4}</h4> <p>$9.98</p>
    <button className={styles.button}>Register</button>
    </div>

    <div className={styles.one}>
        <h4>{course5}</h4>
        <p>$2.98</p>
    <button className={styles.button}>Register</button>
    </div>

    <div className={styles.one}>
        <h4>{course6}</h4>
        <p>$1.49</p>
    <button className={styles.button}>Register</button>
    </div>

    

</div>



    );
}
export default Course