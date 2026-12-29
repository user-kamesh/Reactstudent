function items(props){
    return(
    
<div className="props">
    <h2>{props.name}</h2>
    <h3>{props.details}</h3>
    <h4>{props.duration}</h4>
    <button>Register</button>
</div>
    );
}

export default items;