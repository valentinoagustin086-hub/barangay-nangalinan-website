const loginForm =
    document.getElementById("loginForm");

const loginPage =
    document.getElementById("loginPage");

const mainWebsite =
    document.getElementById("mainWebsite");

const loginError =
    document.getElementById("loginError");


loginForm.addEventListener("submit", function(event){

    event.preventDefault();

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value.trim();


    if(
        username === "valentino" &&
        password === "Iloveyou"
    ){

        loginPage.style.display = "none";

        mainWebsite.style.display = "block";

        loginError.style.display = "none";

        showSection("home");

    }

    else{

        loginError.style.display = "block";

    }

});


const navLinks =
    document.querySelectorAll("nav a");


navLinks.forEach(function(link){

    link.addEventListener("click", function(event){

        event.preventDefault();

        const sectionId =
            this.getAttribute("href").substring(1);

        showSection(sectionId);

    });

});


function showSection(sectionId){

    const sections =
        document.querySelectorAll(
            "#mainWebsite section"
        );

    sections.forEach(function(section){

        section.style.display = "none";

    });


    const selectedSection =
        document.getElementById(sectionId);

    if(selectedSection){

        selectedSection.style.display = "block";

    }


    const homeInfo =
        document.getElementById("homeInfo");

    if(homeInfo){

        if(sectionId === "home"){

            homeInfo.style.display = "block";

        }

        else{

            homeInfo.style.display = "none";

        }

    }


    navLinks.forEach(function(link){

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            === "#" + sectionId
        ){

            link.classList.add("active");

        }

    });


    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}


const requestForm =
    document.getElementById("requestForm");

const message =
    document.getElementById("message");


if(requestForm){

    requestForm.addEventListener(
        "submit",
        function(event){

            event.preventDefault();

            const firstName =
                document.getElementById("firstName").value;

            const lastName =
                document.getElementById("lastName").value;

            const documentType =
                document.getElementById("documentType").value;


            message.innerHTML =
                "Request submitted successfully!<br>" +
                "Thank you, " +
                firstName +
                " " +
                lastName +
                ". Your request for <strong>" +
                documentType +
                "</strong> has been received.";


            message.style.display = "block";

            requestForm.reset();

        }
    );

}