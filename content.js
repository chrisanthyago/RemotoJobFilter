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

    // No se va a poder obtener divJobTags porque estamos en otra ventana
    let divJobTags = document.getElementById("divJobTags");
    if (i < numColumn1) {
        divJobTags.firstElementChild.appendChild(div);
    } else if (i < numColumn2) {
        divJobTags.firstElementChild.nextElementSibling.appendChild(div);
    } else {
        divJobTags.lastElementChild.appendChild(div);
    }
}

// Sorts in an array (childNodesJobs) the selected job divs from the parent span (parentJobs) by descending order of the index property in the objects of jsonArrayJobs
function sortArrayJobs() {
    let jobTagsSelected = [];
    for (let jobTagSelected of divJobTags.querySelectorAll("input:checked")) {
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
				// No se va a poder incluir w3-amber en la página de RemotoJob porque esta no incluye los estilos w3.css
                jobTag.className += " w3-amber";
            }
        }
        // Increiblemente se re-ordenan los elementos solo volviendolos a añadir
        divJobs.firstElementChild.nextElementSibling.appendChild(divJobSorted);
    }
}

function sortObjectJobTagsFrequencies() {
    Object.entries(jobTagsFrequencies).sort((a, b) => b[1] - a[1]);
    Object.entries(jobTagsFrequencies).sort(([,a], [,b]) => b - a);
}