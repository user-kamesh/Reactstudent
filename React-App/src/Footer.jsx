function Footer(){


let footerStyle={
    backgroundColor:"#969295",
    marginTop: "auto",
    padding:"15px",
    height:"20px",
    paddingBottom:"45px",
    marginBottom:"0px",
    
}

let pstyle={
     backgroundColor:"#969295",
    textAlign:"center",
    paddingTop:"0px",
    color:"white",
paddingBottom:"20px",
    color:"black",
}

    return(
        <footer style={footerStyle}>
            <p style={pstyle}> Copyright 2027 StudentAPP</p>
        </footer>
    )
}
export default Footer