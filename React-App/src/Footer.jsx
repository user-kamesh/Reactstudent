function Footer(){


let footerStyle={
    backgroundColor:"#969295",
    position:"relative",
    height:"120px",
    width:"100%",
    margin:"0px",
    paddingBottom:"0px",
    Position:"bottom",
    marginBottom :"0px",
      marginTop: "auto",
}

let pstyle={
    textAlign:"center",
    paddingTop:"100px",
    color:"white",
    paddingBottom:"115px",
    marginBottom:"0px",
}

    return(
        <footer style={footerStyle}>
            <p style={pstyle}> Copyright 2027 StudentAPP</p>
        </footer>
    )
}
export default Footer