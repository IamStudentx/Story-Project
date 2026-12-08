
const state = {
    health: 75,
    cash: 20,
    reputation: "Unknown",
    companion: false,
    companionName: "Mara",
    sheriffOutcome: null,
    searchedBodies: false
};

const storyText = document.getElementById("story-text");
const choices = document.getElementById("choices");
const feedback = document.getElementById("feedback");
const sceneImageElement = document.getElementById("scene-image-element");

const sceneImages = {
    "open-road": {
        src: "images/open-road.jpg",
        alt: "A lone rider on a dusty Western road"
    },
    "dusk": {
        src: "images/town.png",
        alt: "The desert town of DUSK at sunset"
    },
    "doctor": {
        src: "images/office.png",
        alt: "A dimly lit doctor's office"
    },
    "saloon": {
        src: "images/saloon.png",
        alt: "A warm lamp-lit Western saloon"
    },
    "sheriff": {
        src: "images/sheriff.png",
        alt: "The sheriff's office with his badge on the desk"
    },
    "beyond": {
        src: "images/open-road.jpg",
        alt: "An empty road stretching beyond DUSK"
    }
};

// Update the player information at the top of the screen.
function updateStatus() {
    document.getElementById("health-value").textContent = state.health;
    document.getElementById("cash-value").textContent = "$" + state.cash;
    document.getElementById("rep-value").textContent = state.reputation;
    document.getElementById("companion-value").textContent =
        state.companion ? state.companionName : "None";
}

// Update the scene headings.
function setScene(location, eyebrow, title, subtitle, chapter, storyTitle) {
    document.getElementById("location-label").textContent = location.toUpperCase();
    document.getElementById("scene-eyebrow").textContent = eyebrow;
    document.getElementById("scene-title").textContent = title;
    document.getElementById("scene-subtitle").textContent = subtitle;
    document.getElementById("chapter-label").textContent = chapter;
    document.getElementById("story-title").textContent = storyTitle;

    const locationKey = location.toLowerCase();
    let imageKey = "dusk";

    if (locationKey.includes("open road")) imageKey = "open-road";
    else if (locationKey.includes("doctor")) imageKey = "doctor";
    else if (locationKey.includes("saloon")) imageKey = "saloon";
    else if (locationKey.includes("sheriff")) imageKey = "sheriff";
    else if (locationKey.includes("beyond")) imageKey = "beyond";

    const sceneImage = sceneImages[imageKey];
    sceneImageElement.alt = sceneImage.alt;

    if (!sceneImageElement.src.endsWith(sceneImage.src)) {
        sceneImageElement.style.opacity = "0";
        window.setTimeout(() => {
            sceneImageElement.src = sceneImage.src;
            sceneImageElement.onload = () => {
                sceneImageElement.style.opacity = "1";
            };
        }, 180);
    }

    feedback.textContent = "";
}

// Display story paragraphs and choice buttons.
function render(paragraphs, options) {
    storyText.innerHTML = paragraphs.map(p => `<p>${p}</p>`).join("");
    choices.innerHTML = "";

    options.forEach(option => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "choice-button";

        if (option.secondary) {
            button.classList.add("secondary");
        }

        button.textContent = option.text;
        button.addEventListener("click", option.action);

        choices.appendChild(button);
    });
}

// Start or restart the game.
function startGame() {
    state.health = 75;
    state.cash = 20;
    state.reputation = "Unknown";
    state.companion = false;
    state.sheriffOutcome = null;
    state.searchedBodies = false;

    updateStatus();

    setScene(
        "The Open Road",
        "A WESTERN STORY",
        "Dusk to Dawn",
        "Every man has a past. Some towns refuse to let it stay there.",
        "PROLOGUE",
        "A Bad Turn"
    );

    render([
        "The plan was simple. Ride into town, take the money, and be gone before anyone knew what happened."
    ], [
        { text: "Continue", action: openingSecond }
    ]);
}

// Show the second opening passage.
function openingSecond() {
    render([
        "But plans have a way of falling apart. The first shot came from somewhere behind the bank. Then another. In seconds, the street was filled with gunfire and shouting."
    ], [
        { text: "Continue", action: openingDecision }
    ]);
}

// Present the situation and the player's first choices.
function openingDecision() {
    render([
        "Randal Scrim, better known as Scrim Scram, found himself behind an overturned wagon. His ears rang. Dust and smoke filled the air. He reached for his revolver and checked the street.",
        "There was no sign of the others. No one was coming to help him. He had a choice to make, and not much time to make it."
    ], [
        { text: "Search the bodies", action: searchBodies },
        { text: "Get out of there", action: fleeScene, secondary: true }
    ]);
}

// Search the bodies after the robbery.
function searchBodies() {
    state.searchedBodies = true;
    state.cash += 15;
    state.health -= 5;
    state.reputation = "Survivor";

    updateStatus();

    setScene(
        "The Open Road",
        "PROLOGUE",
        "The Price of Staying",
        "A little money. A little blood.",
        "PROLOGUE",
        "A Bad Turn"
    );

    render([
        "Scrim moved between the bodies, keeping low and listening for anyone who might still be nearby. He found a few dollars, some ammunition, and a pocket watch that had stopped ticking.",
        "He recognized every face. Men he'd ridden with, drank with, and trusted. Whoever hit the gang had done it cleanly. There was no time to grieve.",
        "A sharp pain in his side reminded him that he had not come away untouched. He took what he could and headed for the nearest town: DUSK."
    ], [
        { text: "Ride to DUSK", action: arriveTown }
    ]);
}

// Escape the robbery.
function fleeScene() {
    state.reputation = "Survivor";
    updateStatus();

    setScene(
        "The Open Road",
        "PROLOGUE",
        "No Looking Back",
        "The gunfire fades, but the questions follow.",
        "PROLOGUE",
        "A Bad Turn"
    );

    render([
        "Scrim did not risk staying. He mounted his horse and rode hard until the gunfire was little more than a memory.",
        "He left behind the money, the bodies, and the men who had trusted him. He told himself there had been nothing he could do.",
        "DUSK was the nearest town. He needed a place to lie low, and perhaps someone who could tell him what had gone wrong."
    ], [
        { text: "Ride to DUSK", action: arriveTown }
    ]);
}

// Arrive in DUSK.
function arriveTown() {
    setScene(
        "DUSK",
        "CHAPTER ONE",
        "A Town Called DUSK",
        "A quiet town with a long memory.",
        "CHAPTER ONE",
        "A Place to Lay Low"
    );

    render([
        "By sundown, Scrim reached DUSK. The town sat low against the desert, its buildings worn by years of dust and heat. A few lamps burned in the windows, but most of the street was quiet.",
        "He needed to get his bearings. His side hurt, his money was limited, and he had no idea who could be trusted.",
        "Three places caught his attention: a saloon with warm light spilling through its windows, a doctor's office with a lantern still burning, and the sheriff's office at the end of the street."
    ], [
        { text: "Visit the Saloon", action: visitSaloon },
        { text: "Visit the Doctor", action: visitDoctor },
        { text: "Visit the Sheriff's Office", action: visitSheriff }
    ]);
}

// Return to the town hub.
function returnTown(message) {
    setScene(
        "DUSK",
        "CHAPTER ONE",
        "A Town Called DUSK",
        "The town has more to tell, if you know where to look.",
        "CHAPTER ONE",
        "Choose Your Next Move"
    );

    render([
        message || "The street is quiet again. There are still places in DUSK worth a visit.",
        "Scrim can keep looking around town before deciding what to do next."
    ], [
        { text: "Visit the Saloon", action: visitSaloon },
        { text: "Visit the Doctor", action: visitDoctor },
        { text: "Visit the Sheriff's Office", action: visitSheriff }
    ]);
}

// DOCTOR
function visitDoctor() {
    setScene(
        "Doctor's Office",
        "DUSK",
        "The Good Doctor",
        "Some wounds are easier to see than others.",
        "CHAPTER ONE",
        "A Necessary Visit"
    );

    render([
        "The doctor's office smelled of alcohol, tobacco, and old wood. A tired-looking man in a white shirt glanced up from his desk.",
        "\"You look like you've had a rough ride,\" he said. \"Sit down before you fall down.\"",
        "The doctor cleaned the wound in Scrim's side and wrapped it tightly. He worked without asking too many questions."
    ], [
        { text: "Make small talk", action: doctorTalk },
        { text: "Stay quiet", action: doctorSilence }
    ]);
}

function doctorTalk() {
    state.health = Math.min(100, state.health + 20);
    updateStatus();

    setScene(
        "Doctor's Office",
        "DUSK",
        "Loose Talk",
        "A little conversation can go a long way.",
        "CHAPTER ONE",
        "The Doctor's Story"
    );

    render([
        "\"Strange thing about this town,\" the doctor said while tying off the bandage. \"People come here to disappear, but trouble always seems to find them.\"",
        "He mentioned that the sheriff had been keeping unusual hours lately. There had been strangers coming and going from the office after dark, and the doctor had seen a wagon leave town on the night of the robbery.",
        "\"I don't ask questions,\" he said. \"That's how a man keeps his teeth around here.\"",
        "Scrim thanked him. The wound felt better, but the doctor's words stayed with him."
    ], [
        { text: "Return to the street", action: () => returnTown("The doctor has patched Scrim up. His comments about the sheriff give Scrim something to think about.") }
    ]);
}

function doctorSilence() {
    state.health = Math.min(100, state.health + 20);
    updateStatus();

    setScene(
        "Doctor's Office",
        "DUSK",
        "No Questions Asked",
        "Not every conversation needs words.",
        "CHAPTER ONE",
        "The Doctor's Story"
    );

    render([
        "Scrim said little while the doctor worked. The old man seemed grateful for it.",
        "\"You'll live,\" the doctor muttered. \"Try not to make a habit of coming in here half-dead.\"",
        "As Scrim stood to leave, he noticed a newspaper clipping on the desk. It mentioned a robbery outside town, but the date had been marked through in ink.",
        "The doctor followed his eyes and quietly folded the paper away."
    ], [
        { text: "Return to the street", action: () => returnTown("The doctor has patched Scrim up, though the newspaper clipping raises a few questions.") }
    ]);
}

// SALOON
function visitSaloon() {
    setScene(
        "The Saloon",
        "DUSK",
        "The Last Chance Saloon",
        "Whiskey, cards, and people with something to hide.",
        "CHAPTER ONE",
        "A Drink and a Game"
    );

    render([
        "The saloon was warm and loud compared to the street. A piano played in the corner, and a handful of locals sat around tables pretending not to watch Scrim walk in.",
        "He took a seat at the bar. The bartender gave him a once-over but did not ask his name.",
        "There were two ways to spend the evening."
    ], [
        { text: "Play Blackjack", action: startBlackjack },
        { text: "Have a drink", action: haveDrink }
    ]);
}

function haveDrink() {
    state.cash = Math.max(0, state.cash - 2);
    updateStatus();

    setScene(
        "The Saloon",
        "DUSK",
        "A Familiar Stranger",
        "Some people are harder to forget than others.",
        "CHAPTER ONE",
        "A Drink at the Bar"
    );

    render([
        "Scrim ordered a whiskey and took his time with it. Across the room, a woman sat alone, watching the room with the kind of attention that suggested she missed very little.",
        "She caught Scrim looking and raised her glass. Her name was Mara. She had been in DUSK long enough to know which people were trouble, and she seemed to have decided Scrim was worth watching.",
        "\"You look like a man running from something,\" she said. \"Question is, are you running toward anything?\""
    ], [
        { text: "Talk to Mara", action: talkToWoman },
        { text: "Leave her alone", action: declineWoman, secondary: true }
    ]);
}

function talkToWoman() {
    state.companion = true;
    updateStatus();

    setScene(
        "The Saloon",
        "DUSK",
        "An Unlikely Ally",
        "A little trust can be more dangerous than a loaded gun.",
        "CHAPTER ONE",
        "Mara"
    );

    render([
        "Scrim joined her table. They spoke quietly at first, trading small truths and larger lies. Mara knew the town well, but she was careful about what she shared.",
        "She had her own reasons for staying in DUSK, and she recognized the look of someone who had lost more than he cared to admit.",
        "\"I don't know what you're mixed up in,\" she said, \"but I know this town isn't as quiet as it looks. If you're going to stir things up, you may want someone watching your back.\"",
        "Scrim accepted her offer. Mara would travel with him from here on out."
    ], [
        { text: "Return to the street", action: () => returnTown("Mara has agreed to accompany Scrim. She will be with him for the rest of the story.") }
    ]);
}

function declineWoman() {
    setScene(
        "The Saloon",
        "DUSK",
        "A Missed Connection",
        "Some roads are easier traveled alone.",
        "CHAPTER ONE",
        "A Drink at the Bar"
    );

    render([
        "Scrim finished his drink and left the woman to her thoughts. He had enough trouble following him already.",
        "Outside, the night air was cool. The sheriff's office stood at the end of the street, its windows dark except for a thin line of light beneath the door."
    ], [
        { text: "Return to the street", action: () => returnTown("Scrim leaves the saloon alone. The night is still young.") }
    ]);
}

// BLACKJACK
function makeDeck() {
    const suits = ["♠", "♥", "♦", "♣"];
    const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
    const deck = [];

    suits.forEach(suit => {
        ranks.forEach(rank => {
            deck.push({ rank: rank, suit: suit });
        });
    });

    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    return deck;
}

function drawCard(deck) {
    return deck.pop();
}

function handValue(hand) {
    let total = 0;
    let aces = 0;

    hand.forEach(card => {
        if (card.rank === "A") {
            total += 11;
            aces++;
        } else if (["K", "Q", "J"].includes(card.rank)) {
            total += 10;
        } else {
            total += Number(card.rank);
        }
    });

    while (total > 21 && aces > 0) {
        total -= 10;
        aces--;
    }

    return total;
}

function cardHTML(card) {
    const red = ["♥", "♦"].includes(card.suit) ? " red" : "";
    return `<div class="playing-card${red}">${card.rank}${card.suit}</div>`;
}

function startBlackjack() {
    if (state.cash < 5) {
        returnTown("Scrim doesn't have enough money to play another hand.");
        return;
    }

    const deck = makeDeck();
    const player = [drawCard(deck), drawCard(deck)];
    const dealer = [drawCard(deck), drawCard(deck)];

    playBlackjack(deck, player, dealer, false);
}

function playBlackjack(deck, player, dealer, dealerTurn) {
    setScene(
        "The Saloon",
        "DUSK",
        "The Blackjack Table",
        "Twenty-one. The house always thinks it has the edge.",
        "CHAPTER ONE",
        "A Game of Chance"
    );

    storyText.innerHTML = `
        <p>The dealer shuffles the deck and slides two cards your way.</p>
        <div class="blackjack-table">
            <div class="hand-label">DEALER</div>
            <div class="cards">
                ${dealer.map((card, index) => {
                    if (!dealerTurn && index === 1) {
                        return '<div class="playing-card">?</div>';
                    }
                    return cardHTML(card);
                }).join("")}
            </div>
            <div class="hand-label">SCRIM: ${handValue(player)}</div>
            <div class="cards">
                ${player.map(cardHTML).join("")}
            </div>
        </div>
    `;

    choices.innerHTML = "";

    if (!dealerTurn && handValue(player) < 21) {
        addChoice("Hit", function() {
            player.push(drawCard(deck));

            if (handValue(player) > 21) {
                finishBlackjack(player, dealer, "bust");
            } else if (handValue(player) === 21) {
                playBlackjack(deck, player, dealer, true);
            } else {
                playBlackjack(deck, player, dealer, false);
            }
        });

        addChoice("Stand", function() {
            playBlackjack(deck, player, dealer, true);
        });
    } else {
        finishBlackjack(player, dealer, "stand");
    }
}

function addChoice(text, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";
    button.textContent = text;
    button.addEventListener("click", action);
    choices.appendChild(button);
}

function finishBlackjack(player, dealer, result) {
    let outcome;

    if (result === "bust" || handValue(player) > 21) {
        outcome = "You bust. The dealer pulls the chips toward himself.";
        state.cash = Math.max(0, state.cash - 5);
    } else {
        while (handValue(dealer) < 17) {
            dealer.push(makeDeck().pop());
        }

        const playerTotal = handValue(player);
        const dealerTotal = handValue(dealer);

        if (dealerTotal > 21 || playerTotal > dealerTotal) {
            outcome = "You win. The dealer counts out your winnings without smiling.";
            state.cash += 5;
        } else if (playerTotal === dealerTotal) {
            outcome = "A push. Neither of you wins a thing.";
        } else {
            outcome = "The dealer wins. He gathers the chips and deals the next hand.";
            state.cash = Math.max(0, state.cash - 5);
        }
    }

    updateStatus();

    setScene(
        "The Saloon",
        "DUSK",
        "The Hand Is Over",
        "Luck comes and goes. Trouble tends to stay.",
        "CHAPTER ONE",
        "A Game of Chance"
    );

    render([
        outcome,
        `Your hand: ${handValue(player)}. Dealer's hand: ${handValue(dealer)}.`,
        "Scrim pushes his chair back. There are other things to do in DUSK."
    ], [
        { text: "Play another hand", action: startBlackjack },
        { text: "Return to the street", action: () => returnTown("Scrim leaves the blackjack table.") }
    ]);
}

// SHERIFF
function visitSheriff() {
    setScene(
        "Sheriff's Office",
        "DUSK",
        "The Law in DUSK",
        "A badge does not always mean a man is honest.",
        "CHAPTER ONE",
        "An Unwelcome Visit"
    );

    render([
        "The sheriff's office was small and tidy. A man behind the desk looked up as Scrim entered. His badge was polished bright enough to catch the lamplight.",
        "\"Evening,\" the sheriff said. \"You new in town? We don't get many strangers who look like they've been through a war.\"",
        "The sheriff had heard rumors about a robbery outside town. He watched Scrim carefully, waiting to see what he would say."
    ], [
        { text: "Tell him the truth", action: () => sheriffConversation(true) },
        { text: "Lie about the robbery", action: () => sheriffConversation(false) }
    ]);
}

function sheriffConversation(toldTruth) {
    setScene(
        "Sheriff's Office",
        "DUSK",
        "A Sheriff's Questions",
        "The truth is not always the safest answer.",
        "CHAPTER ONE",
        "A Curious Conversation"
    );

    let paragraphs;

    if (toldTruth) {
        paragraphs = [
            "Scrim admitted that he had been near the robbery. He left out the parts that mattered most, but the sheriff seemed to know more than he let on.",
            "\"Funny thing,\" the sheriff said. \"We received word about that robbery before anyone in town could have seen it happen.\"",
            "He opened a drawer to put away a paper. Inside, Scrim caught sight of a telegram bearing the name of the gang's leader. The message was dated the day before the robbery."
        ];
    } else {
        paragraphs = [
            "Scrim claimed he had been riding alone and knew nothing about a robbery. The sheriff nodded, though his eyes never left Scrim's face.",
            "\"That's a shame,\" the sheriff said. \"Because someone sent me a message about it yesterday. Told me exactly who would be involved.\"",
            "He reached for a drawer. Scrim noticed a telegram inside, bearing the name of the gang's leader and a date from the day before the robbery."
        ];
    }

    render(paragraphs, [
        { text: "Ask him about the telegram", action: discoverSecret }
    ]);
}

// Discover the sheriff's secret.
function discoverSecret() {
    setScene(
        "Sheriff's Office",
        "CHAPTER TWO",
        "The Secret in Plain Sight",
        "The answer was waiting in the open all along.",
        "CHAPTER TWO",
        "A Familiar Name"
    );

    render([
        "The sheriff shut the drawer, but it was too late. Scrim had seen the name. The telegram connected the sheriff to the gang before the robbery ever happened.",
        "\"You weren't supposed to see that,\" the sheriff said. For the first time, the confidence in his voice slipped.",
        "The sheriff had known about the robbery in advance. The message suggested that someone in DUSK had helped arrange it, and that Scrim's gang had been led into an ambush.",
        "Scrim realized the robbery was never meant to be a clean job. Someone had set the whole thing in motion. Now the sheriff knew Scrim had seen the evidence."
    ], [
        { text: "Confront the sheriff", action: sheriffDecision }
    ]);
}

// Decide what to do with the sheriff.
function sheriffDecision() {
    setScene(
        "Sheriff's Office",
        "CHAPTER TWO",
        "A Badge for a Price",
        "There is more than one way to take a man's power.",
        "CHAPTER TWO",
        "The Sheriff's Fate"
    );

    render([
        "The sheriff stood slowly, his hand resting near the desk. Outside, the town carried on as if nothing had happened.",
        "\"You don't know what you're getting into,\" he said. \"Whatever you think you found, it won't bring your friends back.\"",
        "Scrim had the evidence. What he did with it would decide what kind of man walked out of the office."
    ], [
        { text: "Blackmail him and take the badge", action: blackmailSheriff },
        { text: "Take the badge by force", action: takeBadgeByForce },
        { text: "Expose the truth to the town", action: exposeSheriff, secondary: true }
    ]);
}

// Become sheriff through blackmail.
function blackmailSheriff() {
    state.sheriffOutcome = "blackmail";
    state.reputation = "The New Law";
    updateStatus();

    setScene(
        "DUSK",
        "CHAPTER THREE",
        "A Deal in the Dark",
        "The badge changes hands.",
        "CHAPTER THREE",
        "A New Sheriff"
    );

    render([
        "Scrim laid out what he knew and made the sheriff understand how quickly the whole town could learn it. The sheriff looked toward the door, then back at the telegram.",
        "He could fight, but the evidence would still be there. In the end, he handed over the badge.",
        "By morning, DUSK had a new sheriff. Scrim had traded one kind of outlaw life for another kind of power."
    ], [
        { text: "Continue", action: relationshipEnding }
    ]);
}

// Become sheriff by force.
function takeBadgeByForce() {
    state.sheriffOutcome = "force";
    state.reputation = "The New Law";
    state.health = Math.max(1, state.health - 15);
    updateStatus();

    setScene(
        "DUSK",
        "CHAPTER THREE",
        "The Hard Way",
        "A badge taken by blood carries its own weight.",
        "CHAPTER THREE",
        "A New Sheriff"
    );

    render([
        "The sheriff reached for his weapon. Scrim was quicker. The struggle was short, ugly, and loud enough to bring a few faces to the windows.",
        "When it was over, the sheriff was dead and his badge lay on the floor. Scrim picked it up.",
        "The town would need a lawman. Scrim had made sure there was an opening."
    ], [
        { text: "Continue", action: relationshipEnding }
    ]);
}

// Expose the sheriff's secret.
function exposeSheriff() {
    state.sheriffOutcome = "expose";
    state.reputation = "Outlaw";
    updateStatus();

    setScene(
        "DUSK",
        "CHAPTER THREE",
        "The Truth Gets Out",
        "Some secrets burn brighter in daylight.",
        "CHAPTER THREE",
        "The Sheriff's Secret"
    );

    render([
        "Scrim took the telegram into the street and made sure the right people saw it. By the time the sun came up, the sheriff's secret was no longer a secret.",
        "The town turned on the sheriff, but that did not make Scrim a hero. People knew who he was now. They knew he had been part of the robbery.",
        "With the sheriff exposed, Scrim had no badge and no official place in town. But for the first time since arriving, he could decide what happened next."
    ], [
        { text: "Stay in DUSK", action: stayInTown },
        { text: "Leave town", action: leaveTown, secondary: true }
    ]);
}

// Stay in DUSK without becoming sheriff.
function stayInTown() {
    state.sheriffOutcome = "stay";
    state.reputation = "Known Face";
    updateStatus();

    setScene(
        "DUSK",
        "CHAPTER THREE",
        "A Place to Stay",
        "Not every man needs a badge to make a home.",
        "CHAPTER THREE",
        "Staying in DUSK"
    );

    render([
        "Scrim had no interest in wearing the sheriff's badge. He had exposed the man who held it, and that was enough for now.",
        "The people of DUSK knew his past, but the sheriff's secret had changed the way they looked at him. Some still kept their distance. Others seemed willing to give him a chance.",
        "For once, Scrim did not have to ride on. He could stay in town and decide what kind of life to make for himself."
    ], [
        { text: "Continue", action: relationshipEnding }
    ]);
}

// Leave DUSK by choice.
function leaveTown() {
    state.sheriffOutcome = "leave";
    state.reputation = "Outlaw";
    updateStatus();

    setScene(
        "Beyond DUSK",
        "CHAPTER THREE",
        "The Road Out",
        "Some truths set you free. Others make you run.",
        "CHAPTER THREE",
        "Leaving DUSK"
    );

    render([
        "Scrim had exposed the sheriff, but that did not make him a hero. The town knew who he was now, and the law would soon come looking.",
        "He saddled his horse and left DUSK behind. Whatever waited beyond the desert, at least he would face it on his own terms."
    ], [
        { text: "Continue", action: relationshipEnding }
    ]);
}

// If Mara is with Scrim, give the player a final relationship choice.
function relationshipEnding() {
    if (!state.companion) {
        showFinalEnding(false);
        return;
    }

    const isLeaving = state.sheriffOutcome === "leave";

    setScene(
        isLeaving ? "Beyond DUSK" : "DUSK",
        "EPILOGUE",
        "The Road Ahead",
        "Even the toughest outlaw has something to lose.",
        "EPILOGUE",
        "One Last Decision"
    );

    render([
        "Mara has stayed by Scrim through everything that happened in DUSK. Now that the dust has settled, the two of them have to decide what comes next.",
        "\"I won't ask you to become someone else,\" Mara said. \"But I need to know if there's room for me in whatever comes next.\"",
        "Scrim has one last decision to make."
    ], [
        { text: "Let her go her own way", action: () => showFinalEnding(false) },
        { text: "Stay together", action: () => showFinalEnding(true) }
    ]);
}

// Display the correct final ending.
function showFinalEnding(together) {
    let title = "";
    let location = "";
    let endingText = "";

    if (state.sheriffOutcome === "blackmail") {
        title = "The Sheriff of DUSK";
        location = "DUSK";
        endingText = "Scrim kept the sheriff's secret quiet and took the badge for himself. By morning, he was the law in DUSK. The town had a new sheriff, though the way he earned the badge was known to very few.";
    }

    else if (state.sheriffOutcome === "force") {
        title = "The Sheriff of DUSK";
        location = "DUSK";
        endingText = "The old sheriff was gone, and Scrim took his badge. The people of DUSK would have to get used to seeing the man they once suspected wearing the star. He had claimed his place in town, and he intended to keep it.";
    }

    else if (state.sheriffOutcome === "stay") {
        title = "A Place in DUSK";
        location = "DUSK";
        endingText = "Scrim stayed in DUSK, but not as its sheriff. The town knew his past and knew what he had uncovered. He had no badge and no promise that life would be easy, but he finally had a place where he could choose to put down roots.";
    }

    else if (state.sheriffOutcome === "leave") {
        title = "The Road Beyond DUSK";
        location = "Beyond DUSK";
        endingText = "Scrim rode out of DUSK after exposing the sheriff. The town was behind him, and whatever waited beyond the desert was his to face. Leaving was his decision, and he made it knowing there was no turning back.";
    }

    // Add the companion ending.
    if (state.companion && together) {
        endingText += " Mara chose to stay with him. Whether in DUSK or on the road beyond it, they decided to face whatever came next together.";
    }

    else if (state.companion && !together) {
        endingText += " Mara chose her own path. Scrim let her go, knowing that caring for someone sometimes means not asking them to stay.";
    }

    else {
        endingText += " Scrim faced the future alone, with no one beside him but the choices he had made.";
    }

    setScene(
        location,
        "THE END",
        title,
        location === "DUSK"
            ? "The town remains. The past does too."
            : "The road stretches out beyond the town.",
        "EPILOGUE",
        "Dusk to Dawn"
    );

    render([
        endingText,
        location === "DUSK"
            ? "The sun rose over DUSK. For once, Scrim had nowhere else he needed to be."
            : "DUSK disappeared behind the horizon. The next chapter would begin somewhere else."
    ], [
        { text: "Play Again", action: startGame }
    ]);
}

// Restart button.
document.getElementById("restart-button").addEventListener("click", startGame);

// Begin the game when the page loads.
startGame();