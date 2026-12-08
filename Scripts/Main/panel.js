// Get Data from HTML
const page = document.getElementById("page");
const panelSlider = document.querySelector("#panel .animated-background");

// Function(s) to change main page from Panel
function openSearch(){page.src = "search.html";}
function openContacts(){page.src = "contacts.html";}
function openRequests(){page.src = "requests.html";}

// Function for Calling Initial Functions
function init(){
    
    // Change Page Location
    page.src = "contacts.html";
}

// Add a Event Listener to Move Animation
window.addEventListener("message", (event) => {
    
    // Check Data Type
    if (!event.data.type === "tab") return;
    
    // Check Current Tab & Move Animation Tab
    if (event.data.tab === "search"){
        panelSlider.style.left = "0%";
    }
    else if (event.data.tab === "requests"){
        panelSlider.style.left = "25%"
    }
    else if (event.data.tab === "contacts"){
        panelSlider.style.left = "50%";
    }
    else if (event.data.tab === "settings"){
        panelSlider.style.left = "75%";
    }
});

// Call Initial Function
init();