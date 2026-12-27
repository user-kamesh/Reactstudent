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
    <div className='one'><h1>{course1}</h1>
       <button>Register</button></div>

    <div className='two'><h1>{course2}</h1>
    <button>Register</button></div>
    <div className='three'><h1>{course3}</h1>
    <button>Register</button></div>
    <div className='four'><h1>{course4}</h1>
    <button>Register</button></div>
    <div className='five'><h1>{course5}</h1>
    <button>Register</button></div>
    <div className='six'><h1>{course6}</h1>
    <button>Register</button></div>
</div>
    );
}
export default Course