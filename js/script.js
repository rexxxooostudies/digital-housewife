let choresCompleted = 0;
let totalAdValue = 0;

const choreData = {
    1: {
    userFeedback: "Your friend replied: 'Thank you, I really needed this today!'",
    officeTakeaway: "<strong>New Business Insight:</strong> Your comforting reply showed that your friend is stressed—helping advertisers target both of you with wellness and self-care ads (+Php0.06).",
    value: 0.06
    },
    2: {
    userFeedback: "14 friends saved your recommendations!",
    officeTakeaway: "<strong>Free Advertising:</strong> You just promoted 3 beauty brands to your trusted circle for free, creating high-value shopping data for retail sponsors (+Php0.14).",
    value: 0.14
    },
    3: {
    userFeedback: "Friday dinner is set! Everyone thanked you for organizing.",
    officeTakeaway: "<strong>Audience Retention:</strong> By planning this hangout, you kept 7 friends active on the app all week and revealed where you'll be dining Friday (+Php0.09).",
    value: 0.09
    }
};

function completeChore(id) {
    const btn = document.getElementById(`btn-${id}`);
    if (btn.disabled) return;

    // 1. Mark chore complete
    btn.disabled = true;
    btn.textContent = "Chore Completed ✓";
    choresCompleted++;
    document.getElementById("choreCounter").textContent = `Chores Done: ${choresCompleted} / 3`;

    // 2. Show warm personal feedback in the room
    const data = choreData[id];
    document.getElementById(`msg-${id}`).textContent = data.userFeedback;

    // 3. Update Room 4 (The Partner's Office) in plain language
    totalAdValue += data.value;
    document.getElementById("profitDisplay").textContent = `Php${totalAdValue.toFixed(2)}`;
    document.getElementById("officeLog").innerHTML = data.officeTakeaway;
}

function toggleModal(id, show) {
    document.getElementById(id).classList.toggle("hidden", !show);
}

function showReflection() {
    toggleModal("exitModal", false);
    const section = document.getElementById("reflectionSection");
    section.classList.remove("hidden");
    section.scrollIntoView({ behavior: "smooth" });
}
