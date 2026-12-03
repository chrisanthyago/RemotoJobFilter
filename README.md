# RemotoJob Filter

A Chrome extension that filters and sorts job listings on the RemotoJob website [remotojob.com](https://web.archive.org/web/20260829233225/https://remotojob.com/) based on professional skills. The extension will provide a user-friendly interface for users to input their preferences and will display the filtered job listings in a clear and organized manner.

![RemotoJob Filter (Chrome Extension) v1.0](https://remotojobfilter.pages.dev/img/products_remoto_job_filter.webp "RemotoJob Filter (Chrome Extension) v1.0")

## Available at

Get it at [remotojobfilter.pages.dev](https://remotojobfilter.pages.dev/) > Download.

## Installation

1. **Download the ZIP file**: Get it at [remotojobfilter.pages.dev](https://remotojobfilter.pages.dev/) > Download.
2. **Extract the ZIP file**: Unzip the downloaded .zip file into a dedicated folder on your computer (make sure the folder contains a manifest.json file).
3. **Open Extensions**: Open Google Chrome, type chrome://extensions in the address bar, and press Enter (or click the three vertical dots in the top-right corner > Extensions > Manage Extensions).
4. **Enable Developer mode**: Turn on the Developer mode toggle in the top-right corner.
5. **Load unpacked**: Click the Load unpacked button in the top-left corner, select the extracted extension folder, and confirm.

## Execution

1. The extension adds a user interface at the top of the RemotoJob website [remotojob.com](https://web.archive.org/web/20260829233225/https://remotojob.com/) containing job listings, where users can select their professional skills using checkboxes. Then, when the **Ordenar las ofertas de empleo remoto y teletrabajo por sus habilidades profesionales seleccionadas** button is clicked, the job listings are sorted according to the selected skills.
2. In addition, the extension allows users to switch the order of the professional skill checkboxes between alphabetical order and order by frequency of appearance in job listings (**Cambiar orden de habilidades profesionales** button). It also provides a button to clear all selected checkboxes (**Reiniciar selección de habilidades profesionales** button).
3. Finally, the extension allows users to reload remote and teleworking job listings in case additional job listings have been loaded since the webpage was initially loaded (**Recargar nuevas ofertas disponibles** button). This is useful for users who want to view all available job listings and sort them according to their selected professional skills.

## Tech Stack

This Chrome Extension utilizes the chrome.scripting API to inject a content script into the RemotoJob website [remotojob.com](https://web.archive.org/web/20260829233225/https://remotojob.com/) when the extension is installed. The content script manipulates the DOM of the webpage to extract job data and create a user interface for selecting job tags and sorting job postings based on those tags. The extension is designed to enhance the user experience by allowing users to filter and sort job postings according to their professional skills.