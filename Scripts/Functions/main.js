// Function for Opening Panel
async function openPanel(headingTxt, spanTxt, btnTxt, callback){
    
    // Get Data from HTML
    const body = document.body;
    const oldDiv = document.getElementById("bottom-panel");
    
    if (oldDiv){
        body.removeChild(oldDiv);
    }
    
    // Make Div(s)
    const mainDiv = document.createElement("div");
    const heading = document.createElement("h2");
    const span = document.createElement("span");
    const panelBtns = document.createElement("div");
    
    // Make Buttons
    const yesBtn = document.createElement("button");
    const noBtn = document.createElement("button");
    
    // Modify Classes and IDs
    mainDiv.id = "bottom-panel";
    panelBtns.id = "buttons";
    
    // Modify Buttons
    heading.textContent = headingTxt;
    span.textContent = spanTxt;
    yesBtn.textContent = btnTxt;
    noBtn.textContent = "Do Nothing";
    
    // Append Childs
    panelBtns.appendChild(yesBtn);
    panelBtns.appendChild(noBtn);
    mainDiv.appendChild(heading);
    mainDiv.appendChild(span);
    mainDiv.appendChild(panelBtns);
    body.appendChild(mainDiv);
    
    // Apply Animation to Main Div
    requestAnimationFrame(() => {
        mainDiv.classList.add("show");
    });
    
    // Get Data From HTML
    const btns = document.querySelectorAll("#bottom-panel #buttons button");
    
    // Add Event Listener to Yes Button
    yesBtn.addEventListener("click", async () => {
        const success = await callback();
        
        // Check Success
        if (!success) return;
        
        // Close Panel
        mainDiv.classList.remove("show");
    });
    
    // Add Event Listener to No Button
    noBtn.addEventListener("click", () => {
        mainDiv.classList.remove("show");
    });
}

// Function for Starting Loading Circle
async function startLoading(parent, func){
    
    // Clone Elements from parent
    const parentContent = Array.from(parent.childNodes);
    
    console.log("height", parent.style.height);
    console.log("width", parent.style.width);
    
    // Create Div
    const circle = document.createElement("div");
    const div = document.createElement("div");
    
    // Modify Classes and IDs
    div.id = "loadingScreen";
    circle.className = "loadingCircle";
    
    // Remove all Elements from Parent
    parent.innerHTML = "";
    
    // Append in Parent
    div.appendChild(circle);
    parent.appendChild(div);
    
    // Try to Call Function
    try{
        await func();
    }
    finally{
        
        // Place all copied elements in parent
        parent.replaceChildren(...parentContent);
    }
}

// Function for Updating RAM on delivery of Socket
function updateRAM(data, type){
    
    // Check Type
    if (type === "message"){
        
        // Update
        const messages = JSON.parse(sessionStorage.getItem("messages") || "[]");
        message = data;
        sessionStorage.setItem("messages", JSON.stringify(messages));
    }
    else if (type === "connection_request"){
        
        // Update
        const requests = JSON.parse(sessionStorage.getItem("connection_requests") || "[]");
        requests.push(data);
        sessionStorage.setItem("connection_requests", requests);
    }
}

// Function for Adding Event Listener for Communicating with socket.jd
function listenSocketJS(){
    
    // Create Event Listener for Adding new Messages
    window.addEventListener("new_message_arrived", (event) =>{
        
        //
        const data = event.detail;
        updateRAM(data, "message");
    });
    
    // Create Event Listener for Adding new Messages
    window.addEventListener("new_connection_request_arrived", (event) => {
        
        //
        const data = event.detail;
        updateRAM(data, "connection_request");
    })
}

// Function for Calling all Initial Functions
function init(){
    
    listenSocketJS();
}

// Call Initial Function
init();