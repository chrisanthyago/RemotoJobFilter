// *******************************************************************************************************************************************
// This script is injected into the page to manipulate the DOM and extract job data from a specific section of the webpage.
// It collects job information, including company names, job titles, tags, and time requirements, and organizes them into an array of objects.
// It also creates a user interface for selecting job tags and sorting jobs based on selected tags.
// This script is intended to run on the page at https://remotojob.com/.
// *******************************************************************************************************************************************

/** @type {HTMLDivElement} divJobs - The div element that contains the job postings on the webpage. */
const divJobs = document.getElementById('yk-remotojob-jobs-archive');
/** @type {string} cssId - The ID of the W3.CSS stylesheet to be added to the document head. */
const cssId = 'w3css';
/** @type {string} cssHref - The URL of the W3.CSS stylesheet to be added to the document head. */
const cssHref = 'https://www.w3schools.com/w3css/4/w3.css';

/** @type {HTMLDivElement} divJobTags - The div element that will hold the job tags checkboxes. */
let divJobTags;
/** @type {HTMLDivElement[]} divsJobs - An array of div elements representing individual job postings. */
let divsJobs;
/** @type {Object[]} arrayJobs - An array of objects representing job postings, each containing company name, job title, tags, and time requirement. */
let arrayJobs;
/** @type {string[]} arrayJobTags - An array of unique job tags extracted from the job postings. */
let arrayJobTags;
/** @type {Object} objectJobTagsFrequencies - An object that maps job tags to their frequencies in the job postings. */
let objectJobTagsFrequencies;
/** @type {boolean} flagJobTagsSortedAlphabetically - A flag indicating whether the job tags should be sorted alphabetically (true) or by frequency (false). */
let flagJobTagsSortedAlphabetically = true;

// ***********************************************
// Create a user interface for selecting job tags.
// ***********************************************

divJobs.firstElementChild.appendChild(createContainer());
setArrayJobs();
setArrayJobTags(flagJobTagsSortedAlphabetically);
createJobTagsCheckboxes();

/**
 * Creates the main container div for the job tags selection interface, including the title, job tags checkboxes, and button bar.
 * @returns {HTMLDivElement} The main container div for the job tags selection interface.
 */
function createContainer() {
    // Add W3.CSS stylesheet to the document head if it hasn't been added yet
    if (!document.getElementById(cssId)) {
        const link = document.createElement('link');
        link.id = cssId;
        link.rel = 'stylesheet';
        link.href = cssHref;
        document.head.appendChild(link);
    }

    // Create a main container div for the job tags selection interface
    const div_1 = document.createElement('div');
    div_1.className = 'w3-main w3-light-green w3-margin-bottom';

    // Title
    const div_21 = document.createElement('div');
    div_21.className = 'w3-center w3-green w3-padding';
    div_1.appendChild(div_21);

    const h5_211 = document.createElement('h5');
    h5_211.className = 'w3-bottombar w3-border-yellow';
    div_21.appendChild(h5_211);

    const p_213 = document.createElement('p');
    p_213.className = 'w3-xlarge';
    p_213.style.marginBottom = '0px';
    p_213.textContent = 'Seleccionar sus habilidades profesionales:';
    div_21.appendChild(p_213);

    // Job Tags Checkboxes
    const div_22 = document.createElement('div');
    div_22.className = 'w3-container w3-green w3-padding';
    div_1.appendChild(div_22);

    // div to hold the job tags checkboxes
    const div_221 = document.createElement('div');
    div_221.className = 'w3-row-padding w3-stretch';
    div_22.appendChild(div_221);
    divJobTags = div_221;

    const div_2211 = document.createElement('div');
    div_2211.className = 'w3-container w3-col m12 l4';
    div_221.appendChild(div_2211);

    const h5_22111 = document.createElement('h5');
    h5_22111.className = 'w3-bottombar w3-border-white';
    div_2211.appendChild(h5_22111);

    const div_2212 = document.createElement('div');
    div_2212.className = 'w3-container w3-col m12 l4';
    div_221.appendChild(div_2212);

    const h5_22121 = document.createElement('h5');
    h5_22121.className = 'w3-bottombar w3-border-white';
    div_2212.appendChild(h5_22121);

    const div_2213 = document.createElement('div');
    div_2213.className = 'w3-container w3-col m12 l4';
    div_221.appendChild(div_2213);

    const h5_22131 = document.createElement('h5');
    h5_22131.className = 'w3-bottombar w3-border-white';
    div_2213.appendChild(h5_22131);

    // Button Bar
    const div_23 = document.createElement('div');
    div_23.className = 'w3-center w3-green w3-padding';
    div_1.appendChild(div_23);

    const div_231 = document.createElement('div');
    div_231.className = 'w3-bar';
    div_23.appendChild(div_231);

    // Button to sort jobs by selected job tags
    const button_2311 = document.createElement('button');
    button_2311.className = 'w3-button w3-amber w3-hover-yellow w3-round w3-ripple';
    button_2311.textContent = 'Ordenar las ofertas de empleo remoto y teletrabajo por sus habilidades profesionales seleccionadas';
    button_2311.onclick = () => {
        updateJobTagsCheckboxes() || sortDivsJobs();
    }
    div_231.appendChild(button_2311);

    div_23.appendChild(document.createElement('br'));

    const div_232 = document.createElement('div');
    div_232.className = 'w3-bar';
    div_23.appendChild(div_232);

    // Button to sort job tags checkboxes
    const button_2321 = document.createElement('button');
    button_2321.className = 'w3-button w3-light-grey w3-hover-white w3-border w3-border-green w3-round w3-ripple';
    button_2321.textContent = 'Cambiar orden de habilidades profesionales';
    button_2321.onclick = () => {
        sortJobTagsCheckboxes();
    }
    div_232.appendChild(button_2321);

    // Button to clear selected job tags checkboxes
    const button_2322 = document.createElement('button');
    button_2322.className = 'w3-button w3-light-grey w3-hover-white w3-border w3-border-green w3-round w3-ripple';
    button_2322.textContent = 'Reiniciar selección de habilidades profesionales';
    button_2322.onclick = () => {
        clearJobTagsCheckboxes();
    };
    div_232.appendChild(button_2322);

    // Button to reload new available job offers
    const button_2323 = document.createElement('button');
    button_2323.className = 'w3-button w3-light-grey w3-hover-white w3-border w3-border-green w3-round w3-ripple';
    button_2323.textContent = 'Recargar nuevas ofertas disponibles';
    button_2323.onclick = () => {
        updateJobTagsCheckboxes();
    }
    div_232.appendChild(button_2323);

    return div_1;
}

/**
 * Set the array of jobs by extracting information from the job divs.
 */
function setArrayJobs() {
    // Get all job divs from the main jobs container
    divsJobs = Array.from(divJobs.querySelectorAll('div.job'));

    // Extract job information from the divs and store it in an array of objects
    arrayJobs = [];
    for (const i in divsJobs) {
        const asJob = divsJobs.at(i).querySelectorAll('a:not([class])');
        if (asJob.item(0) && asJob.item(1)) {
            const objectJob = {};
            objectJob.index = 1 * i;
            objectJob.company_name = asJob.item(0).textContent;
            objectJob.company_url = asJob.item(0).href;
            objectJob.job_title = asJob.item(1).textContent;
            objectJob.job_url = asJob.item(1).href;
            objectJob.job_tags = [];
            divsJobs.at(i).querySelectorAll('a.job-tag').forEach(aJobTag => {
                objectJob.job_tags.push(aJobTag.textContent);
                // console.log(aJobTag.textContent);
            });
            // console.log('----------');
            objectJob.job_tags_selected = null;
            objectJob.job_tags_percentage = null;
            const t = divsJobs.at(i).querySelector('p.job-date').textContent.split(' ');
            objectJob.job_time = t.at(1) === 'h' ? 1*t.at(0) : 24*t.at(0);

            arrayJobs.push(objectJob);
        }
    }
    console.log(arrayJobs);

    // Convert the array of job objects to a JSON string for further processing or storage
    // const jsonJobs = JSON.stringify(arrayJobs);
    // console.log(jsonJobs);

    // Count the frequency of each job tag in the array of job objects and store it in an object
    objectJobTagsFrequencies = {};
    arrayJobs.forEach(objectJob => {
        objectJob.job_tags.forEach(jobTag => {
            objectJobTagsFrequencies[jobTag] = (objectJobTagsFrequencies[jobTag] || 0) + 1;
        });
    });
    console.log(objectJobTagsFrequencies);
}

/**
 * Sets the array of unique job tags based on the array of job objects, and sorts them according to the specified flag.
 * @param {boolean} flagJobTagsSortedAlphabetically - A boolean flag indicating whether the job tags should be sorted alphabetically (true) or by frequency (false).
 */
function setArrayJobTags(flagJobTagsSortedAlphabetically) {
    // Create a new array with all the job tags from the array of job objects, and then filter it to only include unique elements
    arrayJobTags = arrayJobs
        // Create a new array with all the job tags from the array of job objects
        .flatMap(item => item.job_tags)
        // Create a new array with only the unique elements from the previous array
        .filter((item, index, array) => array.indexOf(item) === index);

    // Sort the array of unique job tags based on the specified flag
    if (flagJobTagsSortedAlphabetically) {
        // Sort the elements in ascending order alphabetically, comparing the elements using the localeCompare() method
        arrayJobTags.sort((a, b) => a.localeCompare(b));
    } else {
        // Sort the elements in descending order based on their frequency in the objectJobTagsFrequencies object, and if two elements have the same frequency, sort them alphabetically
        arrayJobTags.sort((a, b) => objectJobTagsFrequencies[b] - objectJobTagsFrequencies[a] || a.localeCompare(b));
        // Object.entries(objectJobTagsFrequencies).sort((a, b) => b[1] - a[1]);
        // Object.entries(objectJobTagsFrequencies).sort(([,a], [,b]) => b - a);
    }
    console.log(arrayJobTags);
}

/**
 * Create checkboxes for each job tag and append them to the divJobTags
 */
function createJobTagsCheckboxes() {
    // Calculate the number of checkboxes to be displayed in each column based on the total number of job tags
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

    // Create the checkboxes for each job tag and append them to the divJobTags
    for (const i in arrayJobTags) {
        const div = document.createElement('div');
        div.className = 'w3-row w3-hover-light-green';

        const divInput = document.createElement('div');
        divInput.className = 'w3-col s1';
        div.appendChild(divInput);

        const input = document.createElement('input');
        input.type = 'checkbox';
        input.id = 'inputJobTag' + i;
        input.name = 'job_tag_' + i;
        input.value = arrayJobTags.at(i);
        input.className = 'w3-margin-top w3-margin-left';
        divInput.appendChild(input);

        const divLabel = document.createElement('div');
        divLabel.className = 'w3-col s11';
        div.appendChild(divLabel);

        const label = document.createElement('label');
        label.setAttribute('for', 'inputJobTag' + i);
        label.className = 'w3-block w3-padding';
        label.textContent = arrayJobTags.at(i).toLocaleUpperCase();
        divLabel.appendChild(label);

        const span = document.createElement('span');
        span.className = 'w3-badge w3-right w3-margin-right w3-white w3-text-green';
        span.textContent = objectJobTagsFrequencies[arrayJobTags.at(i)];
        label.appendChild(span);

        // Append the checkbox div to the appropriate column based on the index of the job tag
        if (i < numColumn1) {
            divJobTags.firstElementChild.appendChild(div);
        } else if (i < numColumn2) {
            divJobTags.firstElementChild.nextElementSibling.appendChild(div);
        } else {
            divJobTags.lastElementChild.appendChild(div);
        }
    }
}

// **********************************************************************
// Modify the user interface for sorting jobs based on selected job tags.
// **********************************************************************

/**
 * Sort the array of job objects (arrayJobs) based on the selected job tags from the checkboxes. For each job object, filter the job tags to include only those that are selected, and calculate the number and percentage of selected job tags. Then, sort the array of job objects by descending order of the job_tags_percentage property, and by ascending order of the index property for jobs with the same percentage.
 */
function sortDivsJobs() {
    // Get the selected job tags from the checkboxes and store them in an array
    const jobTagsSelected = [];
    divJobTags.querySelectorAll("input[type='checkbox']:checked").forEach(item => jobTagsSelected.push(item.value));

    // For each job object in the arrayJobs, filter the job tags to include only those that are selected, and calculate the number and percentage of selected job tags
    arrayJobs.forEach(objectJob => {
        const jobTagsFilter = objectJob.job_tags.filter(item => jobTagsSelected.includes(item));
        objectJob.job_tags_selected = jobTagsFilter.length;
        objectJob.job_tags_percentage = jobTagsFilter.length / objectJob.job_tags.length;
    });

    // Sort the array of job objects (arrayJobs) by descending order of the job_tags_percentage property, and by ascending order of the index property for jobs with the same percentage
    arrayJobs.sort(
        // After ES2019, browsers must use a stable sorting algorithm, when sorting elements on a value, the elements must keep their relative position to other elements with the same value
        // (a, b) => b.job_tags_percentage - a.job_tags_percentage || a.job_time - b.job_time
        (a, b) => b.job_tags_percentage - a.job_tags_percentage || a.index - b.index
    );
    console.log(arrayJobs);

    // Update the classes of the job tags in the divs of jobs based on the selected job tags, and move the divs of jobs to the end of the second section of divJobs to ensure proper display after sorting
    for (const i in divsJobs) {
        // Get the div of the job sorted by the index of the job object in arrayJobs, and update the classes of the job tags based on the selected job tags
        const divJobSorted = divsJobs.at(arrayJobs.at(i).index);
        divJobSorted.querySelectorAll('a.job-tag').forEach(aJobTag => {
            // Remove the classes 'w3-amber' and 'w3-hover-black' from the job tag, and add them back if the job tag is selected
            aJobTag.classList.remove('w3-amber', 'w3-hover-black');
            if (jobTagsSelected.includes(aJobTag.textContent)) {
                aJobTag.classList.add('w3-amber', 'w3-hover-black');
            }
        });

        // Move the div of the job sorted to the end of the second section of divJobs to ensure proper display after sorting
        divJobs.firstElementChild.nextElementSibling.appendChild(divJobSorted);
    }

    // Move the first job div to the end of the second section of divJobs to ensure proper display after sorting
    // divJobs.firstElementChild.nextElementSibling.appendChild(divJobs.firstElementChild.nextElementSibling.firstElementChild);
}

/**
 * Toggle the sorting order of job tags checkboxes between alphabetical and frequency-based, update the array of job tags accordingly, and reload the job tags checkboxes.
 */
function sortJobTagsCheckboxes() {
    if (flagJobTagsSortedAlphabetically) {
        flagJobTagsSortedAlphabetically = false;
    } else {
        flagJobTagsSortedAlphabetically = true;
    }
    setArrayJobTags(flagJobTagsSortedAlphabetically);
    reloadJobTagsCheckboxes();
}

/**
 * Clear all the checkboxes of job tags and update the job tags checkboxes and sort the divs of jobs accordingly.
 */
function clearJobTagsCheckboxes() {
    divJobTags.querySelectorAll("input[type='checkbox']:checked").forEach(item => item.checked = false);
    updateJobTagsCheckboxes() || sortDivsJobs();
}

/**
 * Check if the number of divs of jobs has changed, and if so, update the job tags checkboxes and sort the divs of jobs accordingly.
 * @returns {boolean} - Returns true if the number of divs of jobs has changed, otherwise returns false.
 */
function updateJobTagsCheckboxes() {
    const divsJobsLength = divsJobs?.length;
    const divJobsLength = divJobs?.querySelectorAll('div.job').length;
    // Check if the number of divs of jobs has changed, and if so, update the job tags checkboxes and sort the divs of jobs accordingly
    if (divsJobsLength && divJobsLength && divsJobsLength !== divJobsLength) {
        // If any job has selected job tags, uncheck all checkboxes and sort the divs of jobs accordingly
        if (arrayJobs.some(item => item.job_tags_selected !== null && item.job_tags_selected !== 0)) {
            divJobTags.querySelectorAll("input[type='checkbox']:checked").forEach(item => item.checked = false);
            sortDivsJobs();
            // If the number of divs of jobs has increased, append the new job divs to the appropriate section in the main divJobs
            divsJobs = Array.from(divJobs.querySelectorAll('div.job'));
            for (let i = 0; i < divJobsLength - divsJobsLength; i++) {
                divJobs.firstElementChild.nextElementSibling.appendChild(divsJobs.at(i));
            }
        }

        // Update the arrayJobs and arrayJobTags based on the current state of the job divs
        setArrayJobs();
        setArrayJobTags(flagJobTagsSortedAlphabetically);
        reloadJobTagsCheckboxes();
        sortDivsJobs();

        // Notify that sortDivsJobs method was called due to a change in the number of job divs
        return true;
    } else {
        // Notify that sortDivsJobs method was not called because the number of job divs has not changed
        return false;
    }
}

/**
 * Reloads the job tags checkboxes in the divJobTags element, preserving the previously selected job tags.
 */
function reloadJobTagsCheckboxes() {
    // Get the selected job tags from the checkboxes
    const jobTagsSelected = [];
    divJobTags.querySelectorAll("input[type='checkbox']:checked").forEach(item => jobTagsSelected.push(item.value));

    // Clear the existing checkboxes in the divJobTags
    while (divJobTags.firstElementChild.childElementCount > 1) {
        divJobTags.firstElementChild.removeChild(divJobTags.firstElementChild.lastElementChild);
    }
    while (divJobTags.firstElementChild.nextElementSibling.childElementCount > 1) {
        divJobTags.firstElementChild.nextElementSibling.removeChild(divJobTags.firstElementChild.nextElementSibling.lastElementChild);
    }
    while (divJobTags.lastElementChild.childElementCount > 1) {
        divJobTags.lastElementChild.removeChild(divJobTags.lastElementChild.lastElementChild);
    }

    // Recreate the checkboxes for job tags and restore the checked state based on the previously selected job tags
    createJobTagsCheckboxes();
    divJobTags.querySelectorAll("input[type='checkbox']").forEach(inputCheckbox => {
        if (jobTagsSelected.includes(inputCheckbox.value)) {
            inputCheckbox.checked = true;
        }
    });
}