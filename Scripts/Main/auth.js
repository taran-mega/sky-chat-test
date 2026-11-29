// Get Data from HTML
const loadingScreen = document.getElementById("loadingScreen");
const container = document.getElementById("container");

// Function for Initialising google configuration
function googleInit(){
    
    // Variables
    let clientId = "322837127084-9gmj36400khhk15004daf9mfegqmkdkq.apps.googleusercontent.com";
    
    // Callback Function for Sign-in in backend
    function callback(response){
        
        // Get Credentials
        const id_token = response.credential;
        alert(id_token);
    }
    
    // Configure Google Client
    google.accounts.id.initialize({
        client_id: clientId,
        callback: callback
    });
    
    // Configure Button Appearance
    google.accounts.id.renderButton(
        document.getElementById("google-btn"),
        {
            text: "continue_with",
            theme: "outline_dark",
            shape: "rectangular",
            size: "large"
        }
    )
}

// Function for Calling Initial Functions
function init(){
    
    googleInit();
}

// Call Initial Function
init();