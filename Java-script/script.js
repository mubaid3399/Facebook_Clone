const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]')
const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl))


document.addEventListener("DOMContentLoaded", function () {
    var popoverTrigger = new bootstrap.Popover(document.querySelector('[data-bs-toggle="popover"]'));
});