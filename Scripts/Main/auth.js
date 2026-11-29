// Get Data from HTML
const loadingScreen = document.getElementById("loadingScreen");
const container = document.getElementById("container");

// Function for Initialising google configuration
function googleInit(){
    
    alert("google init func called");
    
    // Variables
    let clientId = "322837127084-9gmj36400khhk15004daf9mfegqmkdkq.apps.googleusercontent.com";
    
    // Callback Function for Sign-in in backend
    async function callback(resp){
        
        alert("callback function called");
        
        // Get Credentials
        const id_token = resp.credential;
        
        alert("Ready to make request");
        
        // Make Request for Sign in
        const response = await fetch(
            `${API_URL}/auth/google`,
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id_token: id_token
                })
            }
        );
        
        alert("Request Made");
        
        // Convert Response into JSON
        const data = await response.json();
        
        // Check Success
        if (data.success){
            window.location.href = "panel.html";
        }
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