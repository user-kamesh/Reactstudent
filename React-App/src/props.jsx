function items(props){

function check(){
    confirm(`Are ok with buying ${props.name}`)
}

    return(
<div className="props">
    <h2>{props.name}</h2>
    <h3>{props.details}</h3>
    <h4>{props.duration}</h4>
    <button onClick={check}>Register</button>
</div>
    );
}
items.defaultProps={
    name :"course",
    details :"full course",
    duration :"6 months"
}

//types
items.PropTypes = {
    name: "string",
    details: "string",
    duration: "string"
}


export default items;