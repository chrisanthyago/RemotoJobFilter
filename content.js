let divJobs = document.getElementById("yk-remotojob-jobs-archive");
let divsJobs = Array.from(divJobs.getElementsByClassName("job"));

let arrayJobs = [];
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
        for (let asJobTag of divsJobs.at(i).getElementsByClassName("job-tag")) {
            objectJob.job_tags.push(asJobTag.textContent);
            // console.log(asJobTag.textContent);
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

// let jsonJobs = JSON.stringify(arrayJobs);
// console.log(jsonJobs);

let arrayJobTags =
    arrayJobs
        // Create a new array from calling a function for every array element and create a new array with the sub-array elements concatenated
        .flatMap(value => value.job_tags)
        // Create a new array filled with elements that pass a test provided by a function that checks the repeated element using the array.indexOf() method
        .filter((value, index, array) => array.indexOf(value) === index)
        // Sort the elements as strings in alphabetical and ascending order, compare the strings in the current locale based on the language settings of the browser
        .sort((a, b) => a.localeCompare(b));
console.log(arrayJobTags);

let objectJobTagsFrequencies = countArrayElements(arrayJobs.flatMap(value => value.job_tags));
console.log(objectJobTagsFrequencies);

function countArrayElements(array) {
    let frequencies = {};
    for (let element of array) {
        frequencies[element] = (frequencies[element] || 0) + 1;
    }
    return frequencies;
}

let idCss = "w3css";
if (!document.getElementById(idCss)) {
    let link = document.createElement("link");
    link.id = idCss;
    link.rel = "stylesheet";
    link.href = "https://www.w3schools.com/w3css/4/w3.css";
    document.head.appendChild(link);
}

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

let button_2311 = document.createElement("button");
button_2311.className = "w3-button w3-amber w3-hover-yellow w3-round w3-ripple";
button_2311.setAttribute("onclick", "sortArrayJobs();");
button_2311.textContent = "Ordenar las ofertas de empleo remoto y teletrabajo por sus habilidades seleccionadas";
div_231.appendChild(button_2311);

// revisar jsonp para cargar script externo en la página web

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

// Sorts in an array (childNodesJobs) the selected job divs from the parent span (parentJobs) by descending order of the index property in the objects of jsonArrayJobs
function sortArrayJobs() {
    let jobTagsSelected = [];
    for (let jobTagSelected of div_221.querySelectorAll("input:checked")) {
        jobTagsSelected.push(jobTagSelected.value);
    }

    for (let objectJob of arrayJobs) {
        let jobTagsFilter = objectJob.job_tags.filter(
            value => jobTagsSelected.includes(value)
        );
        objectJob.job_tags_selected = jobTagsFilter.length;
        objectJob.job_tags_percentage = jobTagsFilter.length / objectJob.job_tags.length;
    }

    // After ES2019, browsers must use a stable sorting algorithm, When sorting elements on a value, the elements must keep their relative position to other elements with the same value.
    arrayJobs.sort(
        (a, b) => b.job_tags_percentage - a.job_tags_percentage || a.job_time - b.job_time
    );
    console.log(arrayJobs);

    for (let i in divsJobs) {
        let divJobSorted = divsJobs.at(arrayJobs.at(i).index);
        for (let jobTag of divJobSorted.getElementsByClassName("job-tag")) {
            jobTag.className = "job-tag";
            if (jobTagsSelected.includes(jobTag.textContent)) {
                jobTag.className += " w3-amber";
            }
        }
        // Increiblemente se re-ordenan los elementos solo volviendolos a añadir
        divJobs.firstElementChild.nextElementSibling.appendChild(divJobSorted);
    }
}

function sortObjectJobTagsFrequencies() {
    Object.entries(objectJobTagsFrequencies).sort((a, b) => b[1] - a[1]);
    Object.entries(objectJobTagsFrequencies).sort(([,a], [,b]) => b - a);
}