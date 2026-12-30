
function navbar(){
let count = 0;

function clicked(){
    count++;
    console.log(count);
}

    return(
       <div className="Navigation"> <nav>
        <div className="btngrid">  <div> 
            <h1>StudentAPP</h1>
            <p>Welcome to the StudentAPP</p></div>

            <div className="btn">
                
<button className="primary" onClick={clicked}>Login</button>
<button className="outline">SignUp</button>
<div>
<a>Home  </a><a> About</a>
</div>

</div> 


            </div>
        </nav>
        
        <div className="news-ticker">
    <div className="breaking">Notice:</div>

    <div className="ticker">
        <div className="ticker-text">
            Latest Courses   |
            Important Announcements  |
            Technology Courses  |
            Registration Open for New Courses  |
            Stay Tuned for More Updates  |  Registrations Starts Soon!!!  |  Contact:Office
        </div>
    </div>
</div>
        </div>
    );
}
export default navbar