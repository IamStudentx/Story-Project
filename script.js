const storyState = {
    hasEvidence: false,
    romance: false,
    visited: [],
    sheriffSecret: false
};

let buttonClickLocked = false;

document.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    if (buttonClickLocked) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
    }

    buttonClickLocked = true;
    window.setTimeout(() => {
        buttonClickLocked = false;
    }, 350);
}, true);

const openingPages = [
    "The plan was simple. Ride into town, take the money, and be gone before anyone knew what happened.",
    "But plans have a way of falling apart.",
    "The first shot came from somewhere behind the bank. Then another. In seconds, the street was filled with gunfire and shouting. Scrim's gang scattered. One by one, the men who had ridden with him fell.",
    "Randal Scrim, better known as Scrim Scram, found himself behind an overturned wagon. His ears rang. Dust and smoke filled the air. He reached for his revolver and checked the street.",
    "There was no sign of the others. No one was coming to help him."
];

let openingPage = 0;

function showOpeningPage() {
    document.getElementById("openingText").textContent = openingPages[openingPage];

    if (openingPage === openingPages.length - 1) {
        document.getElementById("openingNext").hidden = true;
        document.getElementById("openingChoices").hidden = false;
    }
}

document.getElementById("openingNext").addEventListener("click", () => {
    openingPage += 1;
    showOpeningPage();
});

showOpeningPage();

function showScene(heading, message, choices) {
    document.getElementById("story").hidden = true;
    document.getElementById("town").hidden = true;
    document.getElementById("ending").hidden = false;
    document.getElementById("choice-heading").textContent = heading;
    document.getElementById("choice-message").textContent = message;

    const sceneChoices = document.getElementById("sceneChoices");
    sceneChoices.replaceChildren();

    choices.forEach((choice) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = choice.text;
        button.addEventListener("click", choice.action);
        sceneChoices.appendChild(button);
        sceneChoices.appendChild(document.createTextNode(" "));
    });
}

function chooseOpening(choice) {
    const town = document.getElementById("town");

    if (choice === "search") {
        storyState.hasEvidence = true;
        const detail = document.createElement("p");
        detail.textContent = "Scrim searched the bodies quickly. He found cash, ammunition, and a payroll ledger that listed the sheriff's name. The ambush had been planned. He took the evidence and rode for DUSK.";
        town.insertBefore(detail, town.querySelector("p"));
    } else {
        const detail = document.createElement("p");
        detail.textContent = "Scrim did not risk staying. He mounted his horse and rode hard until the gunfire was far behind him. DUSK was the nearest place to find shelter.";
        town.insertBefore(detail, town.querySelector("p"));
    }

    document.getElementById("story").hidden = true;
    town.hidden = false;
}

function visitTown() {
    document.getElementById("ending").hidden = true;
    document.getElementById("town").hidden = false;
    document.getElementById("continueExploring").hidden = storyState.visited.length === 0;
}

function markVisited(location) {
    if (!storyState.visited.includes(location)) {
        storyState.visited.push(location);
    }
}

function chooseLocation(location) {
    if (location === "doctor") {
        goDoctor();
    } else if (location === "saloon") {
        goSaloon();
    } else if (location === "sheriff") {
        goSheriff();
    }
}

function goDoctor() {
    markVisited("doctor");
    showScene(
        "The Doctor's Office",
        "Dr. Bell cleans Scrim's wounds and asks where he got them. She knows enough about DUSK to recognize a town secret when she hears one.",
        [
            {
                text: "Make small talk",
                action: () => showScene(
                    "Learn About DUSK",
                    "Dr. Bell says the freight clerk was found dead last week. The sheriff called it a robbery, but the clerk kept the county books. Harlan has been buying land with money he could not have earned.",
                    [{ text: "Continue exploring DUSK", action: visitTown }]
                )
            },
            {
                text: "Stay silent",
                action: () => showScene(
                    "Get Patched Up",
                    "Scrim says nothing. Dr. Bell finishes the bandage and watches him leave. Whatever she knows, she keeps it to herself.",
                    [{ text: "Continue exploring DUSK", action: visitTown }]
                )
            }
        ]
    );
}

function goSaloon() {
    markVisited("saloon");
    showScene(
        "The Saloon",
        "The Copper Bell Saloon is filled with cards, whiskey, and quiet conversations. Scrim can try the blackjack table or have a drink at the bar.",
        [
            { text: "Play blackjack", action: playBlackjack },
            { text: "Have a drink", action: meetWoman }
        ]
    );
}

function playBlackjack() {
    const scrimScore = Math.floor(Math.random() * 10) + 12;
    const houseScore = Math.floor(Math.random() * 10) + 12;
    let result;

    if (scrimScore > houseScore) {
        result = `Scrim draws ${scrimScore} and the house draws ${houseScore}. Scrim wins the hand.`;
    } else if (scrimScore === houseScore) {
        result = `Scrim draws ${scrimScore} and the house draws ${houseScore}. The hand is a draw.`;
    } else {
        result = `Scrim draws ${scrimScore} and the house draws ${houseScore}. The house wins.`;
    }

    showScene("Play Blackjack", result, [
        { text: "Continue exploring DUSK", action: visitTown }
    ]);
}

function meetWoman() {
    showScene(
        "Meet a Woman",
        "A woman in a dark green coat introduces herself as Mara Vale. She has been in DUSK long enough to know which doors stay locked, and she asks Scrim to sit with her.",
        [
            { text: "Talk to her", action: beginRelationship },
            { text: "Leave her alone", action: leaveWoman }
        ]
    );
}

function beginRelationship() {
    storyState.romance = true;
    showScene(
        "Begin a Relationship",
        "Scrim stays for the conversation. Mara tells him about the road she came down and the life she hopes to find. They agree to stay together for now.",
        [{ text: "Continue exploring DUSK", action: visitTown }]
    );
}

function leaveWoman() {
    showScene(
        "Leave Her Alone",
        "Scrim leaves Mara to her drink and steps back onto the street. He prefers to face DUSK on his own.",
        [{ text: "Continue exploring DUSK", action: visitTown }]
    );
}

function goSheriff() {
    markVisited("sheriff");
    showScene(
        "The Sheriff's Office",
        "Sheriff Harlan asks what Scrim was doing near the bank. Scrim has to decide whether to give the sheriff the truth or invent a story.",
        [
            { text: "Tell the truth", action: () => discoverSheriffSecret(true) },
            { text: "Invent a story", action: () => discoverSheriffSecret(false) }
        ]
    );
}

function discoverSheriffSecret(toldTruth) {
    storyState.sheriffSecret = true;

    const message = toldTruth
        ? "Scrim explains the robbery. Harlan becomes nervous at the mention of the freight clerk, then reaches for a locked ledger. Its records connect him to the stolen payroll and the men who planned the ambush."
        : "Scrim invents a story, but Harlan's answers do not match it. A ledger on his desk connects him to the stolen payroll and the men who planned the ambush.";

    showScene(
        "Discover the Sheriff's Secret",
        message,
        [{ text: "Uncover the Robbery Conspiracy", action: uncoverConspiracy }]
    );
}

function uncoverConspiracy() {
    let evidence = "Dr. Bell's warning, the freight clerk's death, and the names in Harlan's ledger prove that the robbery was no accident.";

    if (storyState.hasEvidence) {
        evidence = "The payroll ledger found after the robbery matches Harlan's records. The evidence proves that Sheriff Harlan arranged the ambush to cover his theft.";
    } else if (storyState.sheriffSecret) {
        evidence = "Harlan's ledger proves that the sheriff arranged the ambush to cover his theft of the county payroll.";
    }

    showScene(
        "Uncover the Robbery Conspiracy",
        evidence,
        [
            { text: "Blackmail the sheriff", action: blackmailSheriff },
            { text: "Take the badge by force", action: takeBadgeByForce },
            { text: "Expose him to DUSK", action: exposeSheriff }
        ]
    );
}

function blackmailSheriff() {
    showScene(
        "Threaten to Expose His Secret",
        "Scrim sets the evidence before Harlan and names his price. Harlan agrees to give up the badge rather than face the people of DUSK.",
        [{ text: "Become Sheriff", action: becomeSheriff }]
    );
}

function takeBadgeByForce() {
    showScene(
        "Take the Badge by Force",
        "Harlan reaches for his gun, but Scrim is faster. The sheriff's badge is pinned to Scrim's coat before sundown.",
        [{ text: "Become Sheriff", action: becomeSheriff }]
    );
}

function becomeSheriff() {
    showScene(
        "A New Sheriff",
        "Scrim has become sheriff of DUSK. The town will soon learn what kind of law he intends to bring.",
        [{ text: "Continue", action: checkRomanceEnding }]
    );
}

function exposeSheriff() {
    showScene(
        "Reveal the Truth to DUSK",
        "Scrim lays the evidence in the street and tells everyone what Harlan has done. The truth spreads through DUSK, and Harlan is arrested. Scrim leaves town as an outlaw before the county marshal arrives.",
        [{ text: "Leave DUSK", action: leaveDusk }]
    );
}

function leaveDusk() {
    showScene(
        "Leave DUSK as an Outlaw",
        "DUSK disappears behind Scrim as he rides west. He has exposed the sheriff and freed himself from the town, but the law may still call him an outlaw.",
        [{ text: "Continue", action: checkRomanceEnding }]
    );
}

function checkRomanceEnding() {
    if (storyState.romance) {
        showScene(
            "Did Scrim Pursue Romance?",
            "Mara has stayed beside Scrim through the last of the conspiracy. Now there is only one question left: does the relationship continue?",
            [
                { text: "Let Her Go", action: endingSeparate },
                { text: "Make It Work", action: endingTogether }
            ]
        );
    } else {
        endingAlone();
    }
}

function endingAlone() {
    showScene(
        "Ending: Alone",
        "Scrim rides on alone. DUSK, the badge, and Mara are behind him. The road is open, and the horizon is the only future he can see.",
        [{ text: "Restart", action: restartStory }]
    );
}

function endingSeparate() {
    showScene(
        "Ending: Separate Paths",
        "At the edge of town, Mara takes the eastern road and Scrim turns west. They share one last look, then ride toward separate futures.",
        [{ text: "Restart", action: restartStory }]
    );
}

function endingTogether() {
    showScene(
        "Ending: Together",
        "Scrim and Mara ride out together beneath the first line of dawn. The road is difficult, but neither one faces it alone.",
        [{ text: "Restart", action: restartStory }]
    );
}

function restartStory() {
    location.reload();
}
