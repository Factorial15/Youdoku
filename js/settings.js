const settingsButton = document.querySelector("#settings-button");
const settingsDialog = document.querySelector("#settings-dialog");
const soundSetting = document.querySelector("#sound-setting");
const highlightSetting = document.querySelector("#highlight-setting");
const languageSetting = document.querySelector("#language-setting");
const textSizeSetting = document.querySelector("#text-size-setting");
const numberSizeSetting = document.querySelector("#number-size-setting");
const numberSizeOutput = document.querySelector("#number-size-output");
const colorModeSetting = document.querySelector("#color-mode-setting");
const backgroundSetting = document.querySelector("#background-setting");
const backgroundUpload = document.querySelector("#background-upload");
const backgroundStatus = document.querySelector("#background-status");
const customBackgroundOption = document.querySelector("#custom-background-option");
const seaBackgroundOption = document.querySelector("#sea-background-option");
const redSeaBackgroundOption = document.querySelector("#red-sea-background-option");
const deleteSeaButton = document.querySelector("#delete-sea-button");
const deleteRedSeaButton = document.querySelector("#delete-red-sea-button");
const deleteCustomButton = document.querySelector("#delete-custom-button");
const backgroundFitRow = document.querySelector("#background-fit-row");
const backgroundFitSetting = document.querySelector("#background-fit-setting");
const backgroundOverlaySetting = document.querySelector("#background-overlay-setting");
const DELETED_PRESETS_KEY = "youdoku-deleted-presets";

const translations = {
    de: {
        pageTitle: "Youdoku",
        eyebrow: "Klassisches Logikrätsel",
        subtitle: "Entspanne dich, leere deinen Kopf und finde deinen Fokus.",
        newGame: "Neues Spiel",
        settings: "Einstellungen",
        continue: "Fortsetzen",
        history: "Spielverlauf",
        historyEyebrow: "Deine Spiele",
        historyEmpty: "Noch keine abgeschlossenen Spiele.",
        closeHistory: "Spielverlauf schließen",
        historyTime: "Zeit",
        historyMistakes: "Fehler",
        statistics: "Statistik",
        statisticsEyebrow: "Deine Leistung",
        closeStatistics: "Statistik schließen",
        currentGame: "Aktuelles Spiel",
        allTime: "Gesamt",
        playtime: "Spielzeit",
        correctFirstGuesses: "Richtige Erstversuche",
        firstGuessAccuracy: "Erstversuch-Quote",
        mistakes: "Fehler",
        undoCount: "Rückgängig",
        hintsUsed: "Hinweise",
        cellsFilled: "Gefüllte Felder",
        gameStatus: "Spielstatus",
        completedStatus: "Abgeschlossen",
        inProgress: "In Arbeit",
        noCurrentGame: "Kein Spiel",
        completedGames: "Abgeschlossene Spiele",
        timerLabel: "Spielzeit",
        chooseChallenge: "Wähle deine Herausforderung",
        selectDifficulty: "Schwierigkeit wählen",
        closeDifficulty: "Schwierigkeitsauswahl schließen",
        easy: "Leicht",
        easyDescription: "Entspannt und anfängerfreundlich",
        medium: "Mittel",
        mediumDescription: "Eine ausgewogene Herausforderung",
        advanced: "Fortgeschritten",
        advancedDescription: "Für erfahrene Spieler",
        hard: "Schwer",
        hardDescription: "Teste deine Logik und Geduld",
        hell: "Hölle",
        hellDescription: "Die ultimative Sudoku-Herausforderung",
        makeItYours: "Mach es zu deinem",
        closeSettings: "Einstellungen schließen",
        soundEffects: "Soundeffekte",
        soundDescription: "Leichte Rückmeldungen abspielen",
        highlightMatches: "Treffer hervorheben",
        highlightDescription: "Felder mit derselben Zahl markieren",
        language: "Sprache",
        languageDescription: "Wähle deine Anzeige-Sprache",
        german: "Deutsch",
        english: "English",
        textSize: "Textgröße",
        textSizeDescription: "Passe die Lesbarkeit an",
        textNormal: "Normal",
        textLarge: "Groß",
        textExtraLarge: "Sehr groß",
        numberSize: "Zahlengröße",
        numberSizeDescription: "Passe die Zahlen außerhalb des Sudoku-Bretts an",
        colorMode: "Farbschema",
        colorModeDescription: "Wähle ein angenehmes Erscheinungsbild",
        white: "Weiß",
        dark: "Dunkel",
        ambientBlue: "Ambient-Blau",
        background: "Hintergrund",
        backgroundDescription: "Wähle ein Bild für diesen Browser",
        backgroundNone: "Kein Bild",
        backgroundSea: "Meer",
        backgroundRedSea: "Red Sea",
        backgroundCustom: "Eigenes Bild",
        uploadBackground: "Bild aus Galerie",
        uploadDescription: "Wird nur auf diesem Gerät gespeichert",
        backgroundSaved: "Hintergrund gespeichert.",
        backgroundError: "Bild konnte nicht geladen werden.",
        backgroundTooLarge: "Dieses Bild ist zu groß für die lokale Speicherung.",
        deletePictures: "Bilder löschen",
        deletePicturesDescription: "Entfernt Bilder aus dieser Browser-Auswahl",
        deleteSea: "Meer löschen",
        deleteRedSea: "Red Sea löschen",
        deleteCustom: "Eigenes Bild löschen",
        presetDeleted: "Bild aus der Auswahl entfernt.",
        customDeleted: "Eigenes Bild gelöscht.",
        backgroundOverlay: "Farbstärke",
        backgroundOverlayDescription: "Wie deutlich die Bildfarbe sichtbar ist",
        backgroundFit: "Bild anpassen",
        backgroundFitDescription: "Wähle, wie das Bild auf den Bildschirm passt",
        fitCover: "Bildschirm füllen",
        fitContain: "Ganz anzeigen",
        fitStretch: "Strecken",
        done: "Fertig",
        playing: "Aktuelles Spiel",
        gameTitle: "Sudoku",
        backToMenu: "Zurück zum Menü",
        erase: "Löschen",
        hint: "Hinweis",
        hintUsed: "Hinweis gesetzt.",
        undo: "Zurück",
        undone: "Letzte Aktion rückgängig gemacht.",
        restart: "Neu starten",
        menu: "Menü",
        generating: "Spiel wird erstellt…",
        selectCell: "Wähle ein leeres Feld.",
        completed: "Sudoku vollständig gelöst!",
        completedEyebrow: "Sudoku abgeschlossen",
        personalBest: "Beste Läufe ohne Hinweise",
        noHintRuns: "Noch keine Läufe ohne Hinweise",
        anotherRound: "Noch eine Runde",
        boardLabel: "Sudoku-Spielbrett",
        numberPadLabel: "Zahlen auswählen",
        cellLabel: "Zeile {row}, Spalte {col}",
        selected: "{difficulty} gewählt."
    },
    en: {
        pageTitle: "Youdoku",
        eyebrow: "Classic logic puzzle",
        subtitle: "Take a breath, clear your mind, and find your focus.",
        newGame: "New game",
        settings: "Settings",
        continue: "Continue",
        history: "Game history",
        historyEyebrow: "Your games",
        historyEmpty: "No completed games yet.",
        closeHistory: "Close game history",
        historyTime: "Time",
        historyMistakes: "Mistakes",
        statistics: "Statistics",
        statisticsEyebrow: "Your performance",
        closeStatistics: "Close statistics",
        currentGame: "Current game",
        allTime: "All time",
        playtime: "Play time",
        correctFirstGuesses: "Correct first guesses",
        firstGuessAccuracy: "First guess accuracy",
        mistakes: "Mistakes",
        undoCount: "Undo",
        hintsUsed: "Hints",
        cellsFilled: "Filled cells",
        gameStatus: "Game status",
        completedStatus: "Completed",
        inProgress: "In progress",
        noCurrentGame: "No game",
        completedGames: "Completed games",
        timerLabel: "Play time",
        chooseChallenge: "Choose your challenge",
        selectDifficulty: "Select difficulty",
        closeDifficulty: "Close difficulty chooser",
        easy: "Easy",
        easyDescription: "Relaxed and beginner friendly",
        medium: "Medium",
        mediumDescription: "A balanced challenge",
        advanced: "Advanced",
        advancedDescription: "For experienced players",
        hard: "Hard",
        hardDescription: "Test your logic and patience",
        hell: "Hell",
        hellDescription: "The ultimate Sudoku challenge",
        makeItYours: "Make it yours",
        closeSettings: "Close settings",
        soundEffects: "Sound effects",
        soundDescription: "Play subtle feedback sounds",
        highlightMatches: "Highlight matches",
        highlightDescription: "Highlight cells with the same number",
        language: "Language",
        languageDescription: "Choose your display language",
        german: "Deutsch",
        english: "English",
        textSize: "Text size",
        textSizeDescription: "Adjust readability",
        textNormal: "Normal",
        textLarge: "Large",
        textExtraLarge: "Extra large",
        numberSize: "Number size",
        numberSizeDescription: "Adjust numbers outside the Sudoku board",
        colorMode: "Color mode",
        colorModeDescription: "Choose a comfortable appearance",
        white: "White",
        dark: "Dark",
        ambientBlue: "Ambient blue",
        background: "Background",
        backgroundDescription: "Choose an image for this browser",
        backgroundNone: "No image",
        backgroundSea: "Sea",
        backgroundRedSea: "Red Sea",
        backgroundCustom: "Custom image",
        uploadBackground: "Image from gallery",
        uploadDescription: "Saved only on this device",
        backgroundSaved: "Background saved.",
        backgroundError: "The image could not be loaded.",
        backgroundTooLarge: "This image is too large for local storage.",
        deletePictures: "Delete images",
        deletePicturesDescription: "Remove images from this browser selection",
        deleteSea: "Delete Sea",
        deleteRedSea: "Delete Red Sea",
        deleteCustom: "Delete custom image",
        presetDeleted: "Image removed from selection.",
        customDeleted: "Custom image deleted.",
        backgroundOverlay: "Color strength",
        backgroundOverlayDescription: "How strongly the image color appears",
        backgroundFit: "Fit image",
        backgroundFitDescription: "Choose how the image fits the screen",
        fitCover: "Fill screen",
        fitContain: "Show entire image",
        fitStretch: "Stretch",
        done: "Done",
        playing: "Current game",
        gameTitle: "Sudoku",
        backToMenu: "Back to menu",
        erase: "Erase",
        hint: "Hint",
        hintUsed: "Hint added.",
        undo: "Undo",
        undone: "Last action undone.",
        restart: "Restart",
        menu: "Menu",
        generating: "Creating game…",
        selectCell: "Select an empty cell.",
        completed: "Sudoku completed!",
        completedEyebrow: "Sudoku completed",
        personalBest: "Best runs without hints",
        noHintRuns: "No hint-free runs yet",
        anotherRound: "Another round",
        boardLabel: "Sudoku board",
        numberPadLabel: "Choose a number",
        cellLabel: "Row {row}, column {col}",
        selected: "{difficulty} selected."
    }
};

function translatePage(language) {
    const dictionary = translations[language];
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        element.textContent = dictionary[element.dataset.i18n];
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        element.setAttribute("aria-label", dictionary[element.dataset.i18nAriaLabel]);
    });
}

function applyTextSize(textSize) {
    document.documentElement.dataset.textSize = textSize;
}

function applyNumberSize(numberSize) {
    const size = Math.min(140, Math.max(80, Number(numberSize) || 100));
    const scale = size / 100;
    document.documentElement.style.setProperty("--number-pad-font-size", `${1.6 * scale}rem`);
    document.documentElement.style.setProperty("--number-pad-mobile-font-size", `${1.4 * scale}rem`);
    numberSizeSetting.value = String(size);
    numberSizeOutput.textContent = `${size}%`;
}

function applyColorMode(colorMode) {
    const selectedMode = ["white", "dark", "ambient-blue"].includes(colorMode)
        ? colorMode
        : "white";
    document.documentElement.dataset.colorMode = selectedMode;
    colorModeSetting.value = selectedMode;
}

function applyBackgroundFit(fit) {
    const selectedFit = ["cover", "contain", "stretch"].includes(fit)
        ? fit
        : "cover";
    document.documentElement.dataset.backgroundFit = selectedFit;
    backgroundFitSetting.value = selectedFit;
}

function applyBackgroundOverlay(strength) {
    const selectedStrength = ["20", "40", "60", "80", "100"].includes(String(strength))
        ? String(strength)
        : "20";
    document.documentElement.dataset.backgroundOverlay = selectedStrength;
    document.documentElement.style.setProperty(
        "--background-overlay-opacity",
        String(Number(selectedStrength) / 100)
    );
    backgroundOverlaySetting.value = selectedStrength;
}

function applyBackground(background, customDataUrl = "") {
    const selectedBackground = ["none", "sea", "red-sea", "custom"].includes(background)
        ? background
        : "none";
    document.documentElement.dataset.background = selectedBackground;
    document.documentElement.style.removeProperty("--background-image");
    backgroundFitRow.hidden = selectedBackground !== "custom";
    deleteCustomButton.hidden = !customDataUrl;

    if (selectedBackground === "custom" && customDataUrl) {
        document.documentElement.style.setProperty(
            "--background-image",
            `url("${customDataUrl}")`
        );
        customBackgroundOption.hidden = false;
        backgroundFitRow.hidden = false;
    } else if (selectedBackground === "custom") {
        document.documentElement.dataset.background = "none";
        backgroundFitRow.hidden = true;
        backgroundSetting.value = "none";
        return;
    }
    backgroundSetting.value = selectedBackground;
}

function getDeletedPresets() {
    try {
        const deleted = JSON.parse(localStorage.getItem(DELETED_PRESETS_KEY));
        return Array.isArray(deleted) ? deleted : [];
    } catch (error) {
        if (error instanceof SyntaxError) {
            return [];
        }
        throw error;
    }
}

function applyDeletedPresetOptions() {
    const deletedPresets = getDeletedPresets();
    seaBackgroundOption.hidden = deletedPresets.includes("sea");
    redSeaBackgroundOption.hidden = deletedPresets.includes("red-sea");
    deleteSeaButton.hidden = deletedPresets.includes("sea");
    deleteRedSeaButton.hidden = deletedPresets.includes("red-sea");

    if (deletedPresets.includes(document.documentElement.dataset.background)) {
        const customDataUrl = localStorage.getItem("youdoku-background-custom") || "";
        applyBackground("none", customDataUrl);
        localStorage.setItem("youdoku-background", "none");
    }
}

function deletePreset(preset) {
    const deletedPresets = getDeletedPresets();
    if (!deletedPresets.includes(preset)) {
        deletedPresets.push(preset);
        localStorage.setItem(DELETED_PRESETS_KEY, JSON.stringify(deletedPresets));
    }
    applyDeletedPresetOptions();

    if (backgroundSetting.value === preset || document.documentElement.dataset.background === preset) {
        const customDataUrl = localStorage.getItem("youdoku-background-custom") || "";
        applyBackground("none", customDataUrl);
        localStorage.setItem("youdoku-background", "none");
    }
    backgroundStatus.textContent = translatePageStatus("presetDeleted");
}

function deleteCustomBackground() {
    localStorage.removeItem("youdoku-background-custom");
    customBackgroundOption.hidden = true;
    deleteCustomButton.hidden = true;
    backgroundFitRow.hidden = true;
    if (document.documentElement.dataset.background === "custom") {
        applyBackground("none");
        localStorage.setItem("youdoku-background", "none");
    }
    backgroundUpload.value = "";
    backgroundStatus.textContent = translatePageStatus("customDeleted");
}

function resizeImage(file) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        const objectUrl = URL.createObjectURL(file);

        image.onload = () => {
            const maxSize = 1400;
            const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
            const canvas = document.createElement("canvas");
            canvas.width = Math.round(image.width * scale);
            canvas.height = Math.round(image.height * scale);
            const context = canvas.getContext("2d");
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            URL.revokeObjectURL(objectUrl);
            resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        image.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            reject(new Error("Image could not be decoded."));
        };
        image.src = objectUrl;
    });
}

function setLanguage(language) {
    const selectedLanguage = translations[language] ? language : "de";
    languageSetting.value = selectedLanguage;
    translatePage(selectedLanguage);
    localStorage.setItem("youdoku-language", selectedLanguage);
    window.dispatchEvent(new CustomEvent("youdoku-language-change", {
        detail: { language: selectedLanguage }
    }));
}

function loadSettings() {
    soundSetting.checked = localStorage.getItem("youdoku-sound") === "true";
    highlightSetting.checked = localStorage.getItem("youdoku-highlight") !== "false";
    const language = localStorage.getItem("youdoku-language") || "de";
    const textSize = localStorage.getItem("youdoku-text-size") || "extra-large";
    const numberSize = localStorage.getItem("youdoku-number-size") || "100";
    const colorMode = localStorage.getItem("youdoku-color-mode") || "white";
    const background = localStorage.getItem("youdoku-background") || "none";
    const customBackground = localStorage.getItem("youdoku-background-custom") || "";
    const backgroundFit = localStorage.getItem("youdoku-background-fit") || "cover";
    const backgroundOverlay = localStorage.getItem("youdoku-background-overlay") || "20";
    languageSetting.value = language;
    textSizeSetting.value = textSize;
    setLanguage(language);
    applyTextSize(textSize);
    applyNumberSize(numberSize);
    applyColorMode(colorMode);
    applyBackground(background, customBackground);
    applyBackgroundFit(backgroundFit);
    applyBackgroundOverlay(backgroundOverlay);
    applyDeletedPresetOptions();
}

settingsButton.addEventListener("click", () => {
    settingsDialog.showModal();
});

soundSetting.addEventListener("change", () => {
    localStorage.setItem("youdoku-sound", String(soundSetting.checked));
});

highlightSetting.addEventListener("change", () => {
    localStorage.setItem("youdoku-highlight", String(highlightSetting.checked));
});

languageSetting.addEventListener("change", () => {
    setLanguage(languageSetting.value);
});

textSizeSetting.addEventListener("change", () => {
    applyTextSize(textSizeSetting.value);
    localStorage.setItem("youdoku-text-size", textSizeSetting.value);
});

numberSizeSetting.addEventListener("input", () => {
    applyNumberSize(numberSizeSetting.value);
    localStorage.setItem("youdoku-number-size", numberSizeSetting.value);
});

colorModeSetting.addEventListener("change", () => {
    applyColorMode(colorModeSetting.value);
    localStorage.setItem("youdoku-color-mode", colorModeSetting.value);
});

backgroundSetting.addEventListener("change", () => {
    const customBackground = localStorage.getItem("youdoku-background-custom") || "";
    applyBackground(backgroundSetting.value, customBackground);
    localStorage.setItem("youdoku-background", backgroundSetting.value);
    backgroundStatus.textContent = "";
});

backgroundUpload.addEventListener("change", async () => {
    const file = backgroundUpload.files[0];
    if (!file || !file.type.startsWith("image/")) {
        backgroundStatus.textContent = translatePageStatus("backgroundError");
        return;
    }

    try {
        const dataUrl = await resizeImage(file);
        localStorage.setItem("youdoku-background-custom", dataUrl);
        localStorage.setItem("youdoku-background", "custom");
        applyBackground("custom", dataUrl);
        backgroundStatus.textContent = translatePageStatus("backgroundSaved");
    } catch (error) {
        const isQuotaError = error.name === "QuotaExceededError";
        backgroundStatus.textContent = translatePageStatus(
            isQuotaError ? "backgroundTooLarge" : "backgroundError"
        );
    }
});

backgroundFitSetting.addEventListener("change", () => {
    applyBackgroundFit(backgroundFitSetting.value);
    localStorage.setItem("youdoku-background-fit", backgroundFitSetting.value);
});

backgroundOverlaySetting.addEventListener("change", () => {
    applyBackgroundOverlay(backgroundOverlaySetting.value);
    localStorage.setItem("youdoku-background-overlay", backgroundOverlaySetting.value);
});

deleteSeaButton.addEventListener("click", () => deletePreset("sea"));
deleteRedSeaButton.addEventListener("click", () => deletePreset("red-sea"));
deleteCustomButton.addEventListener("click", deleteCustomBackground);

function translatePageStatus(key) {
    return translations[document.documentElement.lang][key];
}

window.youdokuI18n = {
    translations,
    translate(key, language = languageSetting.value) {
        return translations[language][key];
    }
};

loadSettings();
