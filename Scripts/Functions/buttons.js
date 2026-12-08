// Class for Making Button
class Button{
    
    // Constructor
    constructor(txt){
        
        // Create Button Element
        this.btn = document.createElement("button");
        this.btn.className = "button";
        
        // Modify it Content
        this.btn.textContent = txt;
    }
    
    // Method To append Div in Parent
    appendInParent(parent){
        
        // Declare Object Arguments
        //this.parent = parent;
        
        // Append in Parent
        parent.appendChild(this.btn);
    }
    
    // Method to take task from Button
    addTask(callback, {waitForResponse = true} = {}){
        
        // Add Event Listener
        this.btn.addEventListener("click", async () => {
            
            // Check Waiting Condition
            if (waitForResponse){
                
                // Apply Task Logic
                const success = await callback();
                
                // Take Task After Success
                if (success){
                   
                   try{
                        this.postSuccessTask();
                    }
                    catch(error){}
                }
            }
            else{
                
                try{
                    this.postSuccessTask();
                }
                catch(error){}
            }
        });
    }
    
    // Method to set a After Success Task
    setPostSuccessTask(func){
        
        // Decalre Task
        this.postSuccessTask = func;
    }
    
    // Method to Change Colors
    changeColors({txtColor = "white", bgColor = "#5c40ff"} = {}){
        
        // Change Colors
        this.btn.style.color = txtColor;
        this.btn.style.backgroundColor = bgColor;
    }
    
    // Method to Set New Sizing
    changeSizes({txtSize = "16px", bgWidth = "50px", bgHeight = "20px"} = {}){
        
        // Set Sized
        this.btn.style.fontSize = txtSize;
        this.btn.style.minWidth = bgWidth;
        this.btn.style.height = bgHeight;
    }
}