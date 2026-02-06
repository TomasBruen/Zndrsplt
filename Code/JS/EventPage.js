document.addEventListener("DOMContentLoaded", function() {
    drawKnownPlayers("knownPlayerDisplay");
    //XXXXXXXX Add function to load previous settings if loading a previously recorded event
});


function createPlayerSelectionBox(playerName) {
    console.log("Calling createPlayerSelectionBox function for the player " + playerName + ".")
    Html = "<div class='container row justify-content-center text-center player-selection-box'>" +
        "<p class='col-9 selection-box-text'>" + playerName + "</p>" +
        "<input class='col-2' id='" + playerName + "SelectionBox' type='checkbox' >" +
        "</div>"
    return Html
}

function drawKnownPlayers(parentID) {
    console.log("Calling drawKnownPlayers function on element ID " + parentID + ".")
    Html = ""
    for (const name of readKnownPlayers()) {
        Html += createPlayerSelectionBox(name)
    }
    document.getElementById(parentID).innerHTML = Html
}

function readKnownPlayers() {
    console.log("Calling readKnownPlayers function.")
        //XXXXXXXX Access dataBase and retrieve player list

    return ['Tom', 'Jake', 'Zac', 'Cheddar', 'Kevin', 'Boyle', 'Crookshanks', 'Doflamingo']
}

function addNewPlayer() {
    console.log("Calling addNewPlayer function.")
    newPlayer = document.getElementById('newPlayerInput').value
    document.getElementById('newPlayerInput').value = ""
    if (newPlayer.length == 0) {
        return null
    }

    knownPlayers = readKnownPlayers()
    if (!knownPlayers.includes(newPlayer)) {
        //XXXXXXXX Add new player to the database
        display = document.getElementById('knownPlayerDisplay')
        display.innerHTML = display.innerHTML + createPlayerSelectionBox(newPlayer)
    }

}

// Takes in a string input and configuration and determines if the string is valid for that configuration.
function inputVerification(input, configuration) {
    console.log("calling inputVerication with config of " + configuration + " on the input of :" + input + ".")
    flag = true
    invalidChars = []
    switch (configuration) {
        case "alphabetic":
            // Iterate through each character in the inputted string
            for (const char of input) {
                // This checks if the character is not an alphabetic or a space
                if ((char.charCodeAt(0) < 65 || char.charCodeAt(0) > 122) && !(char.charCodeAt(0) == 32)) {
                    flag = false
                    invalidChars.push(char)
                }
            }
            console.log("output is :" + flag + ", " + invalidChars)
            return [flag, invalidChars]
            break;
        case "numeric":
            for (const char of input) {
                // This checks if the character is not a numeric value
                if (char.charCodeAt(0) < 48 || char.charCodeAt(0) > 57) {
                    flag = false
                    invalidChars.push(char)
                }
            }
            console.log("output is :" + flag + ", " + invalidChars)
            return [flag, invalidChars]

            break;
        case "alphanumeric":
            for (const char of input) {
                // This checks if it is a valid alphabetic or numeric value (including spaces), we then use the else statement to check for invalid chars
                if ((char.charCodeAt(0) >= 65 && char.charCodeAt(0) <= 122) || (char.charCodeAt(0) <= 57 && char.charCodeAt(0) >= 48) || char.charCodeAt(0) == 32) {} else {
                    flag = false
                    invalidChars.push(char)
                }
            }

            console.log("output is :" + flag + ", " + invalidChars)
            return [flag, invalidChars]

            break;
        default:
            // Unrestricted input, Should be used with caution. (ultimately should be changed, need a alphabetic setting that include punctuation.)
            return [true, []]
            break;
    }
}