// Event listeners for various elements on the page
document.getElementById("btnNavBlock").addEventListener("click", () => toggleClassesById("navBlock", "w3-show"));
document.getElementById("btnSearch").addEventListener("click", mouseEvent => searchText(mouseEvent.currentTarget));
document.getElementById("navBlock").querySelectorAll("a[href]").forEach(item => item.addEventListener("click", () => toggleClassesById("navBlock", "w3-show")));
document.getElementById("navBlock").querySelectorAll("a:not([href])").forEach(item => item.addEventListener("click", () => searchText(item)));
document.getElementById("productSlide").querySelectorAll("button.open-download").forEach(item => item.addEventListener("click", () => toggleDisplayById("mdlDownload")));
document.getElementById("product").querySelectorAll("button.open-download").forEach(item => item.addEventListener("click", () => toggleDisplayById("mdlDownload")));
document.getElementById("productSlide").querySelectorAll("button.w3-display-right, button.w3-display-bottommiddle").forEach(item => item.addEventListener("click", () => plusDivs(1)));
document.getElementById("enterprise").querySelectorAll("div.w3-row-padding>div.w3-col>div.w3-card>div.w3-container").forEach(item => item.lastElementChild.addEventListener("click", () => openModalContact(item.firstElementChild.textContent)));
document.getElementById("enterprise").querySelectorAll("div.w3-center>div.w3-third>ul.w3-ul").forEach(item => item.lastElementChild.firstElementChild.addEventListener("click", () => openModalSignUp(item.firstElementChild.textContent)));
document.getElementById("products").querySelectorAll("img").forEach(item => item.addEventListener("click", () => openModalImage(item)));
document.getElementById("about").querySelectorAll("div>div.w3-row-padding>div.w3-half>ul.w3-ul").forEach(item => item.lastElementChild.firstElementChild.addEventListener("click", () => openModalSignUp(item.firstElementChild.textContent)));
document.getElementById("mdlDownload").querySelector("button").addEventListener("click", () => toggleDisplayById("mdlDownload"));
document.getElementById("mdlContact").querySelector("button").addEventListener("click", () => toggleDisplayById("mdlContact"));
document.getElementById("mdlSignUp").querySelector("button").addEventListener("click", () => toggleDisplayById("mdlSignUp"));
document.getElementById("mdlImage").querySelector("button").addEventListener("click", () => toggleDisplayById("mdlImage"));

// Slideshow
let slideIndex = 0;
plusDivs(0);

/**
 * Moves the slideshow forward or backward by the specified number of slides. It updates the background image of the "product_img" div and displays the corresponding slide based on the current slide index.
 * @param {number} n - The number of slides to move forward (positive) or backward (negative) in the slideshow.
 */
function plusDivs(n) {
    const divHome = document.getElementById("productSlide");
    const divBackgrounds = divHome.getElementsByClassName("w3-animate-opacity");
    slideIndex = (slideIndex + n) % divBackgrounds.length;
    for (const div of divBackgrounds) {
        div.style.display = "none";
    }
    switch (slideIndex) {
        case 0:
            divHome.style.backgroundImage = "url('https://www.w3schools.com/w3images/app.jpg')";
            break;
        case 1:
            divHome.style.backgroundImage = "url('https://www.w3schools.com/w3images/app2.jpg')";
            break;
        case 2:
            divHome.style.backgroundImage = "url('https://www.w3schools.com/w3images/app4.jpg')";
            break;
        default:
            break;
    }
    divBackgrounds[slideIndex].style.display = "inline";
}

/**
 * Toggles the display of an element with the specified ID. If the element is currently hidden (display: none), it will be shown (display: block), and vice versa.
 * @param {string} id - The ID of the element to toggle display for. If the element is currently hidden (display: none), it will be shown (display: block), and vice versa.
 */
function toggleDisplayById(id) {
    const element = document.getElementById(id);
    if (element.style.display === "" || element.style.display === "none") {
        element.style.display = "flex";
    } else {
        element.style.display = "none";
    }
}

/**
 * Toggles the specified classes on the element with the given ID. If the focus parameter is true, it will focus the element if the classes were added, or blur it if the classes were removed.
 * @param {string} id - The ID of the element to toggle classes on.
 * @param {string} classes - A space-separated string of class names to toggle on the element.
 * @param {boolean} [focus] - Optional parameter to determine if the element should be focused after toggling classes. Defaults to false.
 */
function toggleClassesById(id, classes, focus) {
    const element = document.getElementById(id);
    const classNames = classes.split(" ").filter(Boolean);
    const classNamesContains = classNames.every(className => element.classList.contains(className));
    classNames.forEach((className) => {
        if (!element.classList.contains(className)) {
            element.classList.add(className);
        } else {
            element.classList.remove(className);
        }
    });
    if (focus) {
        if (!classNamesContains) {
            element.focus();
        } else {
            element.blur();
        }
    }
}

function openModalContact(contact) {
    document.getElementById("mdlContact").querySelector("span").innerHTML = contact;
    toggleDisplayById("mdlContact");
}

function openModalSignUp(plan) {
    document.getElementById("mdlSignUp").querySelector("span").innerHTML = `${plan} Plan`;
    toggleDisplayById("mdlSignUp");
}

document.getElementById("inpDoB").addEventListener("input", (event) => {
    const date = new Date();
    const yearMin = date.getFullYear() - 120;
    const yearMax = date.getFullYear() - 18;
    const formater = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone });

    event.currentTarget.min = formater.format(date.setFullYear(yearMin));
    event.currentTarget.max = formater.format(date.setFullYear(yearMax));
});

document.getElementById("inpPwd").addEventListener("input", (event) => {
    const confirmPassword = document.getElementById("inpCPwd");
    confirmPassword.pattern = event.currentTarget.value;
});

/**
 * Opens a modal to display the clicked image and its alt text. The modal will show the image's source and alt text in designated elements.
 * @param {HTMLImageElement} image - The image element that was clicked to open the modal. The modal will display the image's source and alt text.
 */
function openModalImage(image) {
    document.getElementById("imgImage").src = image.src;
    document.getElementById("pImage").innerHTML = image.alt;
    toggleDisplayById("mdlImage");
}

/**
 * Search text functionality that toggles the visibility of the search input field and related buttons.
 * @param {HTMLAnchorElement} a - The anchor element that was clicked to trigger the search text functionality.
 */
function searchText(a) {
    const textSearchShow = document.getElementById("txtSearch").classList.contains("w3-show");
    const aHideSmall = a.classList.contains("w3-hide-small");

    if (a.id !== "btnSearch" || !aHideSmall) {
        toggleClassesById("btnNavBlock", "w3-hide-small");
        toggleClassesById("btnSearch", "w3-hide-small");
    }
    toggleClassesById("txtSearch", "w3-show", true);

    if (a.id !== "btnSearch" && !aHideSmall) {
        toggleClassesById("navBlock", "w3-show");
    } else if (textSearchShow) {
        console.log("Search button clicked, searchAction().");
    }
}

/**
 * Event listener to close the navBlock when clicking outside of it.
 */
document.addEventListener("click", (event) => {
    const navBlock = document.getElementById("navBlock");
    const btnNavBlock = document.getElementById("btnNavBlock");
    if (navBlock && navBlock !== event.target && !navBlock.contains(event.target) &&
        btnNavBlock && btnNavBlock !== event.target && !btnNavBlock.contains(event.target) &&
        navBlock.classList.contains("w3-show")) {
            toggleClassesById("navBlock", "w3-show");
    }
});

/**
 * Scroll event listener to show/hide navBar and btnGoToTop based on scroll position.
 */
const navBar = document.getElementById("navBar");
const btnGoToTop = document.getElementById("btnGoToTop");
window.onscroll = () => {
    requestAnimationFrame(() => {
        const h = window.innerHeight - navBar.offsetHeight;
        // Check if the user has scrolled down more than the height of the viewport minus the height of the navBar
        if (document.documentElement.scrollTop > h || document.body.scrollTop > h) {
            // document.documentElement.scrollTop for Chrome, Firefox, IE and Opera and document.body.scrollTop for Safari
            if (!navBar.classList.contains("w3-card") && !btnGoToTop.classList.contains("w3-show")) {
                toggleClassesById("navBar", "w3-card w3-animate-top w3-white");
                toggleClassesById("btnGoToTop", "w3-show");
            }
        } else {
            if (navBar.classList.contains("w3-card") && btnGoToTop.classList.contains("w3-show")) {
                toggleClassesById("navBar", "w3-card w3-animate-top w3-white");
                toggleClassesById("btnGoToTop", "w3-show");
            }
        }
    });
}