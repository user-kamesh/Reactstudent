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
    <div><h1>{course1}</h1></div>
    <div><h1>{course2}</h1></div>
    <div><h1>{course3}</h1></div>
    <div><h1>{course4}</h1></div>
    <div><h1>{course5}</h1></div>
    <div><h1>{course6}</h1></div>
</div>
    );
}
export default Course