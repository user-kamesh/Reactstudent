function Footer(){


let footerStyle={
    backgroundColor:"#969295",
    marginBottom:"0px",
    
}

let pstyle={
     backgroundColor:"#969295",
    color:"black",
    padding:"5px",
}
let pstyle1={
    textAlign:"right",
    margin:"10px 20px 20px 200px",
}

    return(
        <footer style={footerStyle}>
            
            <p style={pstyle1}> Copyright 2027 StudentAPP</p><p style={pstyle}>instagram</p>
            <table>
                <tr><p style={pstyle}>Github</p></tr><tr> <p style={pstyle}>Twitter</p></tr><tr><p style={pstyle}>Linkedin</p></tr><tr>    <p style={pstyle}>facebook</p></tr>
            </table>
          
            
        
        </footer>
    )
}
export default Footer