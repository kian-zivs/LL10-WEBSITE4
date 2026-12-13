var currentPage = "home";
var previousPages = [];




function openPage(page) {


    if (currentPage != page) {
        previousPages.push(currentPage);
    }


    document.getElementById(currentPage).style.display = "none";


    var newPage = document.getElementById(page);


    newPage.style.display = "block";


    newPage.classList.remove("show-animation");


    void newPage.offsetWidth;


    newPage.classList.add("show-animation");


    currentPage = page;


    document.querySelector(".main").scrollTop = 0;
}




function goBack() {


    if (previousPages.length > 0) {


        var lastPage = previousPages.pop();


        document.getElementById(currentPage).style.display = "none";


        var previousPage = document.getElementById(lastPage);


        previousPage.style.display = "block";


        previousPage.classList.remove("show-animation");


        void previousPage.offsetWidth;


        previousPage.classList.add("show-animation");


        currentPage = lastPage;


        document.querySelector(".main").scrollTop = 0;
    }


}




function goHome() {


    document.querySelectorAll(".page").forEach(function(page) {
        page.style.display = "none";
    });


    var homePage = document.getElementById("home");


    homePage.style.display = "block";


    homePage.classList.remove("show-animation");


    void homePage.offsetWidth;


    homePage.classList.add("show-animation");


    currentPage = "home";


    previousPages = [];


    document.querySelector(".main").scrollTop = 0;
}
var currentPage = "home";
var previousPages = [];




function openPage(page) {


    if (currentPage != page) {
        previousPages.push(currentPage);
    }


    document.getElementById(currentPage).style.display = "none";


    var newPage = document.getElementById(page);


    newPage.style.display = "block";


    newPage.classList.remove("show-animation");


    void newPage.offsetWidth;


    newPage.classList.add("show-animation");


    currentPage = page;


    document.querySelector(".main").scrollTop = 0;
}




function goBack() {


    if (previousPages.length > 0) {


        var lastPage = previousPages.pop();


        document.getElementById(currentPage).style.display = "none";


        var previousPage = document.getElementById(lastPage);


        previousPage.style.display = "block";


        previousPage.classList.remove("show-animation");


        void previousPage.offsetWidth;


        previousPage.classList.add("show-animation");


        currentPage = lastPage;


        document.querySelector(".main").scrollTop = 0;
    }


}




function goHome() {


    document.querySelectorAll(".page").forEach(function(page) {
        page.style.display = "none";
    });


    var homePage = document.getElementById("home");


    homePage.style.display = "block";


    homePage.classList.remove("show-animation");


    void homePage.offsetWidth;


    homePage.classList.add("show-animation");


    currentPage = "home";


    previousPages = [];


    document.querySelector(".main").scrollTop = 0;
}