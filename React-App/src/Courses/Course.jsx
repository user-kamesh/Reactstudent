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
    <div className='one'><h6>{course1}</h6>
       <button>Register</button></div>

    <div className='two'><h6>{course2}</h6>
    <button>Register</button></div>
    <div className='three'><h6>{course3}</h6>
    <button>Register</button></div>
    <div className='four'><h6>{course4}</h6>
    <button>Register</button></div>
    <div className='five'><h6>{course5}</h6>
    <button>Register</button></div>
    <div className='six'><h6>{course6}</h6>
    <button>Register</button></div>
</div>
    );
}
export default Course