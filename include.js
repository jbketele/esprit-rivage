function includeHTML(id, file) {
    const target = document.getElementById(id);

    if (!target) {
        console.error(`❌ Element #${id} introuvable`);
        return Promise.resolve();
    }

    return fetch(file)
        .then(res => res.text())
        .then(data => {
            target.innerHTML = data;
        })
        .catch(err => console.error("Erreur includeHTML:", err));
}

function initModal() {
    const modal = document.getElementById("modal-devis");
    const btn = document.getElementById("btn-devis");

    if (!modal || !btn) {
        console.warn("Modal ou bouton devis introuvable");
        return;
    }

    const closeBtn = modal.querySelector(".close-devis");

    btn.addEventListener("click", () => {
        modal.classList.add("active");
    });

    closeBtn.addEventListener("click", () => {
        modal.classList.remove("active");
    });

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("active");
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            modal.classList.remove("active");
        }
    });
}


function initOrigineField() {
    const origine = document.getElementById("origine");
    const precisionGroup = document.getElementById("origine-precision-groupe");
    const precisionInput = document.getElementById("origine-precision");
    const precisionLabel = document.getElementById("origine-precision-label");

    if (!origine || !precisionGroup || !precisionInput || !precisionLabel) {
        console.warn("Champ de provenance du formulaire introuvable");
        return;
    }

    const prompts = {
        reseaux_sociaux: "Lesquels ? (Instagram, Facebook, etc.)",
        agence_immobiliere: "Quelle agence immobilière ?",
        autre: "Précisez"
    };

    function updatePrecisionField() {
        const prompt = prompts[origine.value];
        precisionGroup.hidden = !prompt;
        precisionLabel.textContent = prompt || "Précision";
        precisionInput.required = Boolean(prompt);

        if (!prompt) {
            precisionInput.value = "";
        }
    }

    origine.addEventListener("change", updatePrecisionField);
    updatePrecisionField();
}

async function initApp() {
    await includeHTML("header", "/assets/components/header.html");
    await includeHTML("footer", "/assets/components/footer.html");
    await includeHTML("modal-devis", "/assets/components/modal.html");

    initModal();
    initOrigineField();
}

initApp();