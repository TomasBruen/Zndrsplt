let displayStatus = null

function startNewChronical() {
    // If the display is being used call the cleanup function
    if (displayStatus != null) {
        displayCleanup()
    }
    // If the display either starts empty or if the cleanup function empties the display
    // we are then free to display our form for creating a new chronical
    if (displayStatus == null) {
        let display = document.getElementById('main-menu-display')
        html = "<div class='container row justify-content-center text-center' style='padding-top:10vh'>" +
            "<h4 class='header-text'>Chronical Name</h4>" +
            "<input class='col-10' id='chron-name-input' type='text' placeholder='e.g. Bounty board commander'>" +
            "<h4 class='header-text'>Chronical Description</h4>" +
            "<textarea class='col-10' id='chron-description-input' maxlength='256' style='height:80px; margin-bottom:5vh' placeholder='e.g. Commander event with challenges and prizes'></textarea>" +
            "<button class='col-4 main-menu-buttons' onclick='saveNewChron()'>Save chronical</button>" +
            "<div class='col-1 clear-bar'></div>" +
            "<button class='col-4 main-menu-buttons' onclick='displayCleanup()'>Discard chronical</button>" +
            "</div>"
        display.innerHTML = html
        display.classList.add('red-bar')
        displayStatus = 'chronical'
    }
}

function saveNewChron() {
    // XXXXXXXX
    // Validation :: Check text validity then check if chronical already exists (the name)
    // Update database with a new chronical
    // Ask if user what's to create the first event for the chronical
}

function startNewEvent() {
    // If the display is being used call the cleanup function
    if (displayStatus != null) {
        displayCleanup()
    }
    // If the display either starts empty or if the cleanup function empties the display
    // we are then free to display our form for creating a new event
    if (displayStatus == null) {
        let display = document.getElementById('main-menu-display')
        html =
            "<div class='container row justify-content-center text-center' style='padding-top:10vh'>" +
            "<h4 class='header-text'>Event Name</h4>" +
            "<input class='col-10' id='event-name-input' type='text' placeholder='e.g. Dominaria bash week'>" +
            "<h4 class='header-text'>Event Description</h4>" +
            "<textarea class='col-10' id='chron-description-input' maxlength='256' style='height:80px; margin-bottom:5vh' placeholder='e.g. Fratricide is back on the menu boys, time for some brotherly wars'></textarea>" +
            "<button class='col-4 main-menu-buttons' onclick='saveNewEvent()'>Save event</button>" +
            "<div class='col-1 clear-bar'></div>" +
            "<button class='col-4 main-menu-buttons' onclick='displayCleanup()'>Discard event</button>" +
            "</div>"
        display.innerHTML = html
        display.classList.add('red-bar')
        displayStatus = 'creatingEvent'
    }
}

function saveNewEvent() {
    // XXXXXXXX
    // Validation :: Check text validity then check if event already exists (the name)
    // Update database with a new event
    // Transfer the user to the event running page
}

function continueEvent() {
    if (displayStatus != null) {
        displayCleanup()
    }

    if (displayStatus == null) {
        let display = document / getElementById('main-menu-display')
        html = "<div class='container row justify-content-center text-center'>" +
            "<h4 class='header-text'>Chronical Selection</h4>" +

            "<h4 class='header-text'>Event Selection</h4>" +

            "</div>"


        display.innerHTML = html
        display.classList.add('red-bar')
        displayStatus = 'continuingEvent'
    }
    // Request and prep event data from the database
    //window.location = "../HTML/EventPage.html"
}


function displayCleanup() {
    let display = document.getElementById('main-menu-display')
    console.log("Called display cleanup function.")

    if (window.confirm('Discard unsaved changes to new ' + displayStatus + '?')) {
        console.log("Discarding unsaved " + displayStatus + ".");
        display.innerHTML = ""
        display.classList.remove('red-bar')
        displayStatus = null
    } else {
        console.log("Continuing with creation of " + displayStatus + ".")
    }
}