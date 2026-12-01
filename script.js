function chooseOpening(choice) {
    const story = document.getElementById("story");
    const town = document.getElementById("town");

    if (choice === "search") {
        // This choice adds a small story detail before Scrim reaches DUSK.
        const detail = document.createElement("p");
        detail.textContent = "Scrim searched the bodies quickly. He found a little cash and ammunition, but no sign of what had caused the ambush. He took what he could and rode for DUSK.";
        town.insertBefore(detail, town.querySelector("p"));
    } else {
        const detail = document.createElement("p");
        detail.textContent = "Scrim did not risk staying. He mounted his horse and rode hard until the gunfire was far behind him. DUSK was the nearest place to find shelter.";
        town.insertBefore(detail, town.querySelector("p"));
    }

    story.hidden = true;
    town.hidden = false;
}

function chooseLocation(location) {
    const town = document.getElementById("town");
    const ending = document.getElementById("ending");
    const heading = document.getElementById("choice-heading");
    const message = document.getElementById("choice-message");

    const choices = {
        doctor: {
            heading: "The Doctor's Office",
            message: "Scrim decides to visit the doctor's office. Whatever happened during the robbery, he needs to have his wounds looked at."
        },
        saloon: {
            heading: "The Saloon",
            message: "Scrim decides to visit the saloon. A drink and a little conversation might help him learn what kind of town DUSK really is."
        },
        sheriff: {
            heading: "The Sheriff's Office",
            message: "Scrim decides to visit the sheriff's office. Sooner or later, someone is going to ask questions about the robbery."
        }
    };

    heading.textContent = choices[location].heading;
    message.textContent = choices[location].message;

    town.hidden = true;
    ending.hidden = false;
}
