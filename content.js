// *******************************************************************************************************************************************
// This script is injected into the page to manipulate the DOM and extract job data from a specific section of the webpage.
// It collects job information, including company names, job titles, tags, and time requirements, and organizes them into an array of objects.
// It also creates a user interface for selecting job tags and sorting jobs based on selected tags.
// This script is intended to run on the page at https://remotojob.com/.
// *******************************************************************************************************************************************
let divJobs = document.getElementById("yk-remotojob-jobs-archive");

// ***********************************************
// Create a user interface for selecting job tags.
// ***********************************************

// Check if the W3.CSS stylesheet is already loaded, if not, create a link element and append it to the document head
let idCss = "w3css";
if (!document.getElementById(idCss)) {
    let link = document.createElement("link");
    link.id = idCss;
    link.rel = "stylesheet";
    link.href = "https://www.w3schools.com/w3css/4/w3.css";
    document.head.appendChild(link);
}

// Create a main div to hold the job selection interface
let div_1 = document.createElement("div");
div_1.className = "w3-main w3-light-green";
divJobs.firstElementChild.appendChild(div_1);

// Title
let div_21 = document.createElement("div");
div_21.className = "w3-center w3-green w3-padding";
div_1.appendChild(div_21);

let h5_211 = document.createElement("h5");
h5_211.className = "w3-bottombar w3-border-yellow";
div_21.appendChild(h5_211);

let p_213 = document.createElement("p");
p_213.style = "font-family: 'Segoe UI', Arial, sans-serif; font-size: 30px; margin-bottom: 0px;";
p_213.textContent = "Seleccionar sus habilidades profesionales:";
div_21.appendChild(p_213);

// Job Tags Checkboxes
let div_22 = document.createElement("div");
div_22.className = "w3-container w3-green w3-padding";
div_1.appendChild(div_22);

// div for Job Tags
let div_221 = document.createElement("div");
div_221.className = "w3-row-padding w3-stretch";
div_22.appendChild(div_221);

let div_2211 = document.createElement("div");
div_2211.className = "w3-container w3-col m12 l4";
div_221.appendChild(div_2211);

let h5_22111 = document.createElement("h5");
h5_22111.className = "w3-bottombar w3-border-white";
div_2211.appendChild(h5_22111);

let div_2212 = document.createElement("div");
div_2212.className = "w3-container w3-col m12 l4";
div_221.appendChild(div_2212);

let h5_22121 = document.createElement("h5");
h5_22121.className = "w3-bottombar w3-border-white";
div_2212.appendChild(h5_22121);

let div_2213 = document.createElement("div");
div_2213.className = "w3-container w3-col m12 l4";
div_221.appendChild(div_2213);

let h5_22131 = document.createElement("h5");
h5_22131.className = "w3-bottombar w3-border-white";
div_2213.appendChild(h5_22131);

// Button Bar
let div_23 = document.createElement("div");
div_23.className = "w3-center w3-green w3-padding";
div_1.appendChild(div_23);

let div_231 = document.createElement("div");
div_231.className = "w3-bar";
div_23.appendChild(div_231);

// Button to sort jobs based on selected job tags
let button_2311 = document.createElement("button");
button_2311.className = "w3-button w3-amber w3-hover-yellow w3-round w3-ripple";
button_2311.setAttribute("onclick", "window.postMessage(" +
    "{" +
        "type: 'FROM_WEBPAGE'," +
        "action: 'executeContentScriptMethod'," +
        "payload: {" +
            "method: 'sortDivsJobs'" +
        "}" +
    "}, '*');"); // "*" this means there is no origin preference
button_2311.textContent = "Ordenar las ofertas de empleo remoto y teletrabajo por sus habilidades profesionales seleccionadas";
div_231.appendChild(button_2311);

div_23.appendChild(document.createElement("br"));

let div_232 = document.createElement("div");
div_232.className = "w3-bar";
div_23.appendChild(div_232);

// Button to change sorting order of job tags checkboxes
let button_2321 = document.createElement("button");
button_2321.className = "w3-button w3-light-grey w3-hover-white w3-border w3-border-green w3-round w3-ripple";
button_2321.onclick = () => {
    changeSortJobTagsCheckboxes();
}
button_2321.textContent = "Cambiar orden de habilidades profesionales";
div_232.appendChild(button_2321);

// Button to reset the job tags selection
let button_2322 = document.createElement("button");
button_2322.className = "w3-button w3-light-grey w3-hover-white w3-border w3-border-green w3-round w3-ripple";
button_2322.onclick = () => {
    for (let jobTagSelected of div_221.querySelectorAll("input:checked")) {
        jobTagSelected.checked = false;
    }
    sortDivsJobs();
};
button_2322.textContent = "Reiniciar selección de habilidades profesionales";
div_232.appendChild(button_2322);

// Button to create job tags checkboxes
let button_2323 = document.createElement("button");
button_2323.className = "w3-button w3-light-grey w3-hover-white w3-border w3-border-green w3-round w3-ripple";
button_2323.onclick = () => {
    updateJobTagsCheckboxes();
}
// button_2323.setAttribute("onclick", "window.postMessage(" +
//     "{" +
//         "type: 'FROM_WEBPAGE'," +
//         "action: 'executeContentScriptMethod'," +
//         "payload: {" +
//             "method: 'updateJobTagsCheckboxes'" +
//         "}" +
//     "}, '*');");
//     // "*" this means there is no origin preference
button_2323.textContent = "Recargar nuevas ofertas disponibles";
div_232.appendChild(button_2323);

// Variables to hold job data
let divsJobs;
let arrayJobs;
let arrayJobTags;
let objectJobTagsFrequencies;

let flagJobTagsSortedAlphabetically = true;

setArrayJobs();
setArrayJobTags(flagJobTagsSortedAlphabetically);
createJobTagsCheckboxes();

function setArrayJobs() {
    divsJobs = Array.from(divJobs.getElementsByClassName("job"));

    // Extract job data from the divsJobs and store it in an array of job objects
    arrayJobs = [];
    for (let i in divsJobs) {
        let objectJob = {};
        let asJob = divsJobs.at(i).getElementsByTagName("a");
        if (asJob.item(0) && asJob.item(1)) {
            objectJob.index = i;
            objectJob.company_name = asJob.item(0).textContent;
            objectJob.company_url = asJob.item(0).href;
            objectJob.job_title = asJob.item(1).textContent;
            objectJob.job_url = asJob.item(1).href;
            objectJob.job_tags = [];
            for (let aJobTag of divsJobs.at(i).getElementsByClassName("job-tag")) {
                objectJob.job_tags.push(aJobTag.textContent);
                // console.log(aJobTag.textContent);
            }
            // console.log("----------");
            objectJob.job_tags_selected = null;
            objectJob.job_tags_percentage = null;
            let t = divsJobs.at(i).lastElementChild.textContent.split(" ");
            objectJob.job_time = t.at(1) === "h" ? 1*t.at(0) : 24*t.at(0);
        }
        arrayJobs.push(objectJob);
    }
    console.log(arrayJobs);

    // Convert the array of job objects to a JSON string for further processing or storage
    // let jsonJobs = JSON.stringify(arrayJobs);
    // console.log(jsonJobs);

    // Create an object to hold the frequencies of each job tag
    objectJobTagsFrequencies = {};
    for (let objectJob of arrayJobs) {
        for (let jobTag of objectJob.job_tags) {
            objectJobTagsFrequencies[jobTag] = (objectJobTagsFrequencies[jobTag] || 0) + 1;
        }
    }
    console.log(objectJobTagsFrequencies);
}

function setArrayJobTags(flagJobTagsSortedAlphabetically) {
    // Create an array of unique job tags sorted alphabetically from the array of job objects
    arrayJobTags =
        arrayJobs
            // Create a new array from calling a function for every array element and create a new array with the sub-array elements concatenated
            .flatMap(value => value.job_tags)
            // Create a new array filled with elements that pass a test provided by a function that checks the repeated element using the array.indexOf() method
            .filter((value, index, array) => array.indexOf(value) === index);

    if (flagJobTagsSortedAlphabetically) {
        // Sort the elements as strings in alphabetical and ascending order, compare the strings in the current locale based on the language settings of the browser
        arrayJobTags = arrayJobTags.sort((a, b) => a.localeCompare(b));
    } else {
        // Sort the elements by descending order of frequencies using the objectJobTagsFrequencies
        arrayJobTags.sort((a, b) => objectJobTagsFrequencies[b] - objectJobTagsFrequencies[a]);
        // Object.entries(objectJobTagsFrequencies).sort((a, b) => b[1] - a[1]);
        // Object.entries(objectJobTagsFrequencies).sort(([,a], [,b]) => b - a);
    }
    console.log(arrayJobTags);
}

function createJobTagsCheckboxes() {
    // Calculate the number of columns based on the number of job tags
    let numColumn1 = (arrayJobTags.length - (arrayJobTags.length % 3)) / 3;
    let numColumn2 = 2 * numColumn1;
    switch (arrayJobTags.length % 3) {
        case 2:
            numColumn2++;
        case 1:
            numColumn1++;
            numColumn2++;
            break;
    }

    // Create checkboxes for each job tag in the arrayJobTags
    for (let i in arrayJobTags) {
        let div = document.createElement("div");
        div.className = "w3-row w3-hover-light-green";

        let divInput = document.createElement("div");
        divInput.className = "w3-col s1";
        div.appendChild(divInput);

        let input = document.createElement("input");
        input.type = "checkbox";
        input.id = "inputJobTag" + i;
        input.name = "job_tag_" + i;
        input.value = arrayJobTags.at(i);
        input.className = "w3-margin-top w3-margin-left";
        divInput.appendChild(input);

        let divLabel = document.createElement("div");
        divLabel.className = "w3-col s11";
        div.appendChild(divLabel);

        let label = document.createElement("label");
        label.setAttribute("for", "inputJobTag" + i);
        label.className = "w3-block w3-padding";
        label.textContent = arrayJobTags.at(i).toLocaleUpperCase();
        divLabel.appendChild(label);

        let span = document.createElement("span");
        span.className = "w3-badge w3-right w3-margin-right w3-white w3-text-green";
        span.textContent = objectJobTagsFrequencies[arrayJobTags.at(i)];
        label.appendChild(span);

        if (i < numColumn1) {
            div_221.firstElementChild.appendChild(div);
        } else if (i < numColumn2) {
            div_221.firstElementChild.nextElementSibling.appendChild(div);
        } else {
            div_221.lastElementChild.appendChild(div);
        }
    }
}

function updateJobTagsCheckboxes() {
    let divsJobslength = Array.from(divJobs.getElementsByClassName("job")).length;

    if (!arrayJobs || arrayJobs.length !== divsJobslength) {
        // ********************************************************************************
        // Se puede conservar el estado de los checkboxes seleccionados antes de recrearlos
        // ********************************************************************************
        deleteJobTagsCheckboxes();
        setArrayJobs();
        setArrayJobTags(flagJobTagsSortedAlphabetically);
        // Recreate checkboxes with the new jobs available
        createJobTagsCheckboxes();
        sortDivsJobs();
    }
}

function deleteJobTagsCheckboxes() {
    // Remove existing checkboxes
    if (div_221.firstElementChild.childElementCount > 1) {
        div_221.firstElementChild.innerHTML = "";
        div_221.firstElementChild.appendChild(h5_22111);

        div_221.firstElementChild.nextElementSibling.innerHTML = "";
        div_221.firstElementChild.nextElementSibling.appendChild(h5_22121);

        div_221.lastElementChild.innerHTML = "";
        div_221.lastElementChild.appendChild(h5_22131);
    }
}

function changeSortJobTagsCheckboxes() {
    // ********************************************************************************
    // Se puede conservar el estado de los checkboxes seleccionados antes de recrearlos
    // ********************************************************************************
    deleteJobTagsCheckboxes();
    if (flagJobTagsSortedAlphabetically) {
        flagJobTagsSortedAlphabetically = false;
    } else {
        flagJobTagsSortedAlphabetically = true;
    }
    setArrayJobTags(flagJobTagsSortedAlphabetically);
    // Recreate checkboxes with the new sorting order
    createJobTagsCheckboxes();
}

// **********************************************************************
// Modify the user interface for sorting jobs based on selected job tags.
// **********************************************************************

// Function to sort the divs of jobs (divsJobs) based on selected job tags and their frequencies, by descending order of the index property in the objects of arrayJobs
function sortDivsJobs() {
    // Get the selected job tags from the checkboxes
    let jobTagsSelected = [];
    for (let jobTagSelected of div_221.querySelectorAll("input:checked")) {
        jobTagsSelected.push(jobTagSelected.value);
    }

    // Calculate the number and percentage of selected job tags for each job object in arrayJobs
    for (let objectJob of arrayJobs) {
        // Filter the job tags of each job object based on the selected job tags
        let jobTagsFilter = objectJob.job_tags.filter(
            value => jobTagsSelected.includes(value)
        );
        objectJob.job_tags_selected = jobTagsFilter.length;
        objectJob.job_tags_percentage = jobTagsFilter.length / objectJob.job_tags.length;
    }

    // Sort the arrayJobs by job_tags_percentage in descending order and by job_time in ascending order
    arrayJobs.sort(
        // After ES2019, browsers must use a stable sorting algorithm, when sorting elements on a value, the elements must keep their relative position to other elements with the same
        // value.
        // (a, b) => b.job_tags_percentage - a.job_tags_percentage || a.job_time - b.job_time
        (a, b) => b.job_tags_percentage - a.job_tags_percentage || a.index - b.index
    );
    console.log(arrayJobs);

    // Sort the divs of jobs of the divsJobs based on the sorted arrayJobs
    for (let i in divsJobs) {
        // Get the job tags selected for the current job object
        let divJobSorted = divsJobs.at(arrayJobs.at(i).index);
        for (let jobTag of divJobSorted.getElementsByClassName("job-tag")) {
            // Reset the class of job tags to remove any previous highlighting
            jobTag.className = "job-tag";
            if (jobTagsSelected.includes(jobTag.textContent)) {
                jobTag.className += " w3-amber";
            }
        }
        // Append the sorted job div to the appropriate section in the main divJobs
        divJobs.firstElementChild.nextElementSibling.appendChild(divJobSorted);
    }
}



// Configure window.addEventListener to listen for messages sent from ourselves webpage.
window.addEventListener("message", event => {
    // Check if the message is from the current webpage window and has the correct type and action, execute the corresponding method
    if (event.source === window
        && event.data.type && event.data.type === "FROM_WEBPAGE"
        && event.data.action && event.data.action === "executeContentScriptMethod") {
            // Execute the method that is invoked from the webpage
            contentScriptMethod(event.data.payload);
    } else {
        return;
    }
}, false);

// Configure runtime.onMessage.addListener to listen for messages sent from popup or background script.
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type && request.type === "FROM_POPUP"
        && request.action && request.action === "executeContentScriptMethod") {
            // Execute the method that is invoked from popup or background script
            const result = contentScriptMethod(request.payload);
            // Send response back to popup or background script
            sendResponse({ status: "success", response: result });
    }
    // Specifies that 'sendResponse' will send a response asynchronously
    return true;
});

// Especificar el método que se invocará desde la página web, popup o background script.
function contentScriptMethod(data) {
    console.log("Método 'contentScriptMethod' del content script invocado desde la página web, popup o background script.");

    switch (data.method) {
        case "sortDivsJobs":
            sortDivsJobs();
            break;
        case "updateJobTagsCheckboxes":
            updateJobTagsCheckboxes();
            break;
        default:
            console.warn("Método no reconocido:", data.method);
            return "Método no reconocido: " + data.method;
    }

    return "Método 'contentScriptMethod' del content script invocado desde la página web, popup o background script ejecutado correctamente.";
}