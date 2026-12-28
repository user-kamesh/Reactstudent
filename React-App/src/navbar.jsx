
function navbar(){
    return(
       <div className="Navigation"> <nav>
           
            <h1>StudentAPP</h1>
            <p>Welcome to the StudentAPP</p>
            <div>
                
<button class="btn btn-primary">Login</button>
<button class="btn btn-outline">SignUp</button>



            </div>
        </nav>
        
        <div class="news-ticker">
    <div class="breaking">Notice:</div>

    <div class="ticker">
        <div class="ticker-text">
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