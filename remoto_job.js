// Slideshow
let slideIndex = 0;
plusDivs(0);

// Next/previous controls
function plusDivs(n) {
    let x = document.getElementById("home");
    let y = x.getElementsByClassName("w3-animate-opacity");
    for (let i = 0; i < y.length; i++) {
        y[i].style.display = "none";
    }
    slideIndex += n;
    slideIndex = slideIndex % y.length;
    switch (slideIndex) {
        case 0:
            x.style.backgroundImage = "url('https://www.w3schools.com/w3images/app.jpg')";
            break;
        case 1:
            x.style.backgroundImage = "url('https://www.w3schools.com/w3images/app2.jpg')";
            break;
        case 2:
            x.style.backgroundImage = "url('https://www.w3schools.com/w3images/app4.jpg')";
            break;
        default:
            break;
    }
    y[slideIndex].style.display = "inline";
}

// Modal Download
function openModalDownload() {
    let x = document.getElementById("download");
    x.style.display = "block";
}

// Open/Close the element
function toggleDisplayByElement(element) {
    if (element.style.display === "none" || element.style.display === "") {
        element.style.display = "block";
    } else {
        element.style.display = "none";
    }
}

// Open/Close element by id
function toggleDisplayById(id) {
    let x = document.getElementById(id);
    if (x.style.display === "none" || x.style.display === "") {
        x.style.display = "block";
    } else {
        x.style.display = "none";
    }
}

// Modal Image Gallery with image and caption
function openModalWithImg(image) {
    document.getElementById("imgModal").src = image.src;
    document.getElementById("pModal").innerHTML = image.alt;
    toggleDisplayByElement(document.getElementById("modal"));
}

// Used to toggle the CSS class by ID and optionally focus the element
function toggleCssClassById(id, cssClass, focus) {
    let x = document.getElementById(id);
    if (x.className.indexOf(cssClass) === -1) {
        x.className += cssClass;
        if (focus) {
            x.focus();
        }
    } else {
        if (focus) {
            x.blur();
        }
        x.className = x.className.replace(cssClass, "");
    }
}

// Close navBlock if the user clicks outside of it
let navBlock = document.getElementById("navBlock");
let btnNavBlock = document.getElementById("btnNavBlock");
document.addEventListener("click", (event) => {
    if (navBlock && event.target !== navBlock && !navBlock.contains(event.target) && 
        btnNavBlock && event.target !== btnNavBlock && !btnNavBlock.contains(event.target) &&
        navBlock.className.includes("w3-show")) {
            toggleCssClassById("navBlock", " w3-show", false);
    }
});

// Search text function
function searchText(button) {
    if (button.textContent !== "Search" && button.className.includes("w3-hide-small")) {
        if (document.getElementById("textSearch").className.includes("w3-show")) {
            console.log("Search button clicked from navBar, searchAction().");
            // Call to function searchAction();
        } else {
            console.log("Search button clicked from navBar.");
        }
    } else {
        if (button.textContent === "Search") {
            console.log("Search button clicked from navBlock.");
            toggleCssClassById("navBlock", " w3-show", false);
        } else {
            console.log("Search button clicked from navBlock, searchAction().");
            // Call to function searchAction();
        }
        toggleCssClassById("btnNavBlock", " w3-hide-small", false);
        toggleCssClassById("btnSearch", " w3-hide-small", false);
    }
    toggleCssClassById("textSearch", " w3-show", true);
}

// Change style of navBar and btnGoToTop on scroll
let navBar = document.getElementById("navBar");
let btnGoToTop = document.getElementById("btnGoToTop");
let h = window.innerHeight - navBar.offsetHeight;
window.onscroll = () => {
    // document.body.scrollTop for Safari
    // document.documentElement.scrollTop for Chrome, Firefox, IE and Opera
    if (document.body.scrollTop > h || document.documentElement.scrollTop > h) {
        if (!navBar.className.includes("w3-card") && !btnGoToTop.className.includes("w3-show")) {
            toggleCssClassById("navBar", " w3-card w3-animate-top w3-white", false);
            toggleCssClassById("btnGoToTop", " w3-show", false);
        }
    } else {
        if (navBar.className.includes("w3-card") && btnGoToTop.className.includes("w3-show")) {
            toggleCssClassById("navBar", " w3-card w3-animate-top w3-white", false);
            toggleCssClassById("btnGoToTop", " w3-show", false);
        }
    }
}

// Button Download - Send message to content script in active tab to create job tags checkboxes
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("btnDownload").addEventListener("click", async () => {
        // Send message to content script in active tab to create job tags checkboxes
        // 1. Get the active tab
        let [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (activeTab) {
            try {
                // 2. Send message to content script in active tab
                const response = await chrome.tabs.sendMessage(activeTab.id, {
                    type: "FROM_POPUP",
                    action: "executeContentScriptMethod",
                    payload: {
                        method: "updateJobTagsCheckboxes"
                    }
                });
                // await chrome.scripting.executeScript({
                //     target: { tabId: activeTab.id },
                //     func: sortDivsJobs
                // });

                // 3. Handle the response from content script
                if (response && response.status === "success") {
                    console.log("Mensaje enviado correctamente al content script desde la pestaña activa. Respuesta: ", response.response);
                } else {
                    console.error("Error al enviar mensaje al content script desde la pestaña activa: ", response.status ? response.status : "Estado desconocido.");
                }
            } catch (error) {
                console.error("Error al enviar mensaje al content script desde la pestaña activa: ", error.message ? error.message : "Error desconocido.");
            }
        } else {
            console.error("Error al enviar mensaje al content script desde la pestaña activa: No se pudo obtener la pestaña activa.");
        }

        // Send a message to background script using runtime
        // chrome.runtime.sendMessage({ action: "metodoEnBackgroundScript" }, (response) => {
        //     if (!chrome.runtime.lastError) {
        //         console.log("Mensaje enviado correctamente al background script desde runtime. Respuesta: ", response.response ? response.response : "Respuesta desconocida.");
        //     } else {
        //         console.error("Error al enviar mensaje al background script desde runtime: ", chrome.runtime.lastError.message ? chrome.runtime.lastError.message : "Error desconocido");
        //     }
        // });
    });
});