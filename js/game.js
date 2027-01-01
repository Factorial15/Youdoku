const newGameButton = document.querySelector("#new-game-button");
const startCard = document.querySelector(".start-card");
const difficultyPanel = document.querySelector("#difficulty-panel");
const closeDifficultyButton = document.querySelector("#close-difficulty-button");
const difficultyButtons = document.querySelectorAll("[data-difficulty]");
const gameStatus = document.querySelector("#game-status");
const continueButton = document.querySelector("#continue-button");
const historyButton = document.querySelector("#history-button");
const historyPanel = document.querySelector("#history-panel");
const historyList = document.querySelector("#history-list");
const historyEmpty = document.querySelector("#history-empty");
const closeHistoryButton = document.querySelector("#close-history-button");
const historyTabButton = document.querySelector("#history-tab-button");
const statisticsTabButton = document.querySelector("#statistics-tab-button");
const historyTabPanel = document.querySelector("#history-tab-panel");
const statisticsTabPanel = document.querySelector("#statistics-tab-panel");
const gamePanel = document.querySelector("#game-panel");
const gameBoard = document.querySelector("#game-board");
const gameDifficulty = document.querySelector("#game-difficulty");
const gameTimer = document.querySelector("#game-timer");
const gamePlayStatus = document.querySelector("#game-play-status");
const completionDialog = document.querySelector("#completion-dialog");
const completionTime = document.querySelector("#completion-time");
const personalBestList = document.querySelector("#personal-best-list");
const confetti = document.querySelector("#confetti");
const anotherRoundButton = document.querySelector("#another-round-button");
const completionMenuButton = document.querySelector("#completion-menu-button");
const numberPads = document.querySelectorAll(".number-pad");
const backToMenuButton = document.querySelector("#back-to-menu-button");
const hintButton = document.querySelector("#hint-button");
const undoButton = document.querySelector("#undo-button");
const restartButton = document.querySelector("#restart-button");
const menuButton = document.querySelector("#menu-button");
let selectedDifficulty = null;
let puzzle = [];
let solution = [];
let board = [];
let fixedCells = new Set();
let selectedCell = null;
let actionHistory = [];
let elapsedSeconds = 0;
let timerStartedAt = 0;
let timerInterval = null;
let mistakes = 0;
let gameFinished = false;
let correctFirstGuesses = 0;
let firstGuessAttempts = 0;
let hintsUsed = 0;
let undoCount = 0;
let attemptedCells = new Set();
let accountedCurrentPlaytimeSeconds = 0;

const SAVED_GAME_KEY = "youdoku-saved-game";
const HISTORY_KEY = "youdoku-history";
const PERSONAL_BEST_KEY = "youdoku-personal-best";
const STATISTICS_KEY = "youdoku-statistics";
let lifetimeStats = loadLifetimeStats();

const difficulties = {
    easy: 40,
    medium: 35,
    advanced: 31,
    hard: 27,
    hell: 24
};

function shuffled(values) {
    const result = [...values];
    for (let index = result.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
    }

    return result;
}

function getAccuracy(correct, attempts) {
    return attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
}

function renderStatistics() {
    const currentElapsedSeconds = getElapsedSeconds();
    const currentCellsFilled = board.flat().filter((value) => value !== 0).length;
    const lifetimePlaytime = lifetimeStats.playtime
        + currentElapsedSeconds
        - accountedCurrentPlaytimeSeconds;

    document.querySelector("#current-playtime").textContent = formatTime(currentElapsedSeconds);
    document.querySelector("#current-first-guesses").textContent = correctFirstGuesses;
    document.querySelector("#current-first-guess-accuracy").textContent =
        `${getAccuracy(correctFirstGuesses, firstGuessAttempts)}%`;
    document.querySelector("#current-mistakes").textContent = mistakes;
    document.querySelector("#current-undos").textContent = undoCount;
    document.querySelector("#current-hints").textContent = hintsUsed;
    document.querySelector("#current-cells-filled").textContent = currentCellsFilled;
    document.querySelector("#current-status").textContent = translate(
        !selectedDifficulty
            ? "noCurrentGame"
            : gameFinished
                ? "completedStatus"
                : "inProgress"
    );

    document.querySelector("#lifetime-playtime").textContent = formatTime(lifetimePlaytime);
    document.querySelector("#lifetime-completed").textContent = lifetimeStats.completed;
    document.querySelector("#lifetime-first-guesses").textContent =
        lifetimeStats.correctFirstGuesses;
    document.querySelector("#lifetime-first-guess-accuracy").textContent =
        `${getAccuracy(
            lifetimeStats.correctFirstGuesses,
            lifetimeStats.firstGuessAttempts
        )}%`;
    document.querySelector("#lifetime-mistakes").textContent = lifetimeStats.mistakes;
    document.querySelector("#lifetime-undos").textContent = lifetimeStats.undo;
    document.querySelector("#lifetime-hints").textContent = lifetimeStats.hints;
}

function findEmptyCell(targetBoard) {
    for (let row = 0; row < 9; row += 1) {
        for (let col = 0; col < 9; col += 1) {
            if (targetBoard[row][col] === 0) {
                return [row, col];
            }
        }
    }
    return null;
}

function isValidMove(targetBoard, row, col, number) {
    for (let index = 0; index < 9; index += 1) {
        if (index !== col && targetBoard[row][index] === number) {
            return false;
        }
        if (index !== row && targetBoard[index][col] === number) {
            return false;
        }
    }

    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;
    for (let currentRow = boxRow; currentRow < boxRow + 3; currentRow += 1) {
        for (let currentCol = boxCol; currentCol < boxCol + 3; currentCol += 1) {
            if ((currentRow !== row || currentCol !== col)
                && targetBoard[currentRow][currentCol] === number) {
                return false;
            }
        }
    }
    return true;
}

function solveSudoku(targetBoard) {
    const empty = findEmptyCell(targetBoard);
    if (!empty) {
        return true;
    }
    const [row, col] = empty;
    for (const number of shuffled([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
        if (isValidMove(targetBoard, row, col, number)) {
            targetBoard[row][col] = number;
            if (solveSudoku(targetBoard)) {
                return true;
            }
            targetBoard[row][col] = 0;
        }
    }
    return false;
}

function countSolutions(targetBoard, limit = 2) {
    const empty = findEmptyCell(targetBoard);
    if (!empty) {
        return 1;
    }
    const [row, col] = empty;
    let total = 0;
    for (let number = 1; number <= 9; number += 1) {
        if (isValidMove(targetBoard, row, col, number)) {
            targetBoard[row][col] = number;
            total += countSolutions(targetBoard, limit - total);
            targetBoard[row][col] = 0;
            if (total >= limit) {
                return total;
            }
        }
    }
    return total;
}

function generateSolution() {
    const generated = Array.from({ length: 9 }, () => Array(9).fill(0));
    solveSudoku(generated);
    return generated;
}

function generatePuzzle(difficulty) {
    const generatedSolution = generateSolution();
    const generatedPuzzle = generatedSolution.map((row) => [...row]);
    const cells = shuffled(
        Array.from({ length: 81 }, (_, index) => [Math.floor(index / 9), index % 9])
    );
    let clues = 81;

    for (const [row, col] of cells) {
        if (clues <= difficulties[difficulty]) {
            break;
        }
        const oldNumber = generatedPuzzle[row][col];
        generatedPuzzle[row][col] = 0;
        const testBoard = generatedPuzzle.map((currentRow) => [...currentRow]);
        if (countSolutions(testBoard) !== 1) {
            generatedPuzzle[row][col] = oldNumber;
        } else {
            clues -= 1;
        }
    }
    return [generatedPuzzle, generatedSolution];
}

function showDifficultyPanel() {
    startCard.hidden = true;
    difficultyPanel.hidden = false;
    newGameButton.setAttribute("aria-expanded", "true");
    difficultyButtons[0].focus();
}

function hideDifficultyPanel() {
    difficultyPanel.hidden = true;
    startCard.hidden = false;
    newGameButton.setAttribute("aria-expanded", "false");
    newGameButton.focus();
}

newGameButton.addEventListener("click", showDifficultyPanel);
closeDifficultyButton.addEventListener("click", hideDifficultyPanel);

difficultyButtons.forEach((button) => {
    button.addEventListener("click", () => {
        selectedDifficulty = button.dataset.difficulty;
        startGame();
    });
});

function updateGameStatus() {
    if (!selectedDifficulty) {
        return;
    }
    const language = document.documentElement.lang;
    const difficulty = window.youdokuI18n.translate(selectedDifficulty, language);
    gameStatus.textContent = window.youdokuI18n
        .translate("selected", language)
        .replace("{difficulty}", difficulty);
}

window.addEventListener("youdoku-language-change", () => {
    updateGameStatus();
    renderHistory();
    if (personalBestList) {
        renderPersonalBests();
    }
    if (!historyPanel.hidden && !statisticsTabPanel.hidden) {
        renderStatistics();
    }
});

function translate(key) {
    return window.youdokuI18n.translate(key, document.documentElement.lang);
}

function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    const time = [minutes, secs].map((value) => String(value).padStart(2, "0")).join(":");
    return hours > 0 ? `${String(hours).padStart(2, "0")}:${time}` : time;
}

function getElapsedSeconds() {
    if (!timerStartedAt) {
        return elapsedSeconds;
    }
    return elapsedSeconds + Math.floor((Date.now() - timerStartedAt) / 1000);
}

function updateTimer() {
    gameTimer.textContent = formatTime(getElapsedSeconds());
}

function startTimer() {
    clearInterval(timerInterval);
    timerStartedAt = Date.now();
    updateTimer();
    timerInterval = setInterval(updateTimer, 1000);
}

function accountCurrentPlaytime(currentElapsedSeconds) {
    const newPlaytime = currentElapsedSeconds - accountedCurrentPlaytimeSeconds;
    if (newPlaytime > 0) {
        lifetimeStats.playtime += newPlaytime;
        accountedCurrentPlaytimeSeconds = currentElapsedSeconds;
        saveLifetimeStats();
    }
}

function stopTimer() {
    const currentElapsedSeconds = getElapsedSeconds();
    accountCurrentPlaytime(currentElapsedSeconds);
    elapsedSeconds = currentElapsedSeconds;
    timerStartedAt = 0;
    clearInterval(timerInterval);
    timerInterval = null;
    updateTimer();
}

function readLocalJson(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch (error) {
        if (error instanceof SyntaxError) {
            return fallback;
        }
        throw error;
    }
}

function loadLifetimeStats() {
    const savedStats = readLocalJson(STATISTICS_KEY, {});
    const defaults = {
        playtime: 0,
        correctFirstGuesses: 0,
        firstGuessAttempts: 0,
        mistakes: 0,
        undo: 0,
        hints: 0,
        completed: 0
    };
    return Object.fromEntries(
        Object.entries(defaults).map(([key, fallback]) => [
            key,
            Number(savedStats[key]) >= 0 ? Number(savedStats[key]) : fallback
        ])
    );
}

function saveLifetimeStats() {
    localStorage.setItem(STATISTICS_KEY, JSON.stringify(lifetimeStats));
}

function recordLifetimeMetric(metric, amount = 1) {
    lifetimeStats[metric] += amount;
    saveLifetimeStats();
}

function saveCurrentGame() {
    if (gameFinished || !selectedDifficulty) {
        return;
    }
    elapsedSeconds = getElapsedSeconds();
    accountCurrentPlaytime(elapsedSeconds);
    timerStartedAt = Date.now();
    localStorage.setItem(SAVED_GAME_KEY, JSON.stringify({
        difficulty: selectedDifficulty,
        puzzle,
        solution,
        board,
        fixedCells: [...fixedCells],
        actionHistory,
        elapsedSeconds,
        mistakes,
        correctFirstGuesses,
        firstGuessAttempts,
        hintsUsed,
        undoCount,
        attemptedCells: [...attemptedCells]
    }));
}

function getSavedGame() {
    const savedGame = readLocalJson(SAVED_GAME_KEY, null);
    if (!savedGame || !Array.isArray(savedGame.board)
        || !Array.isArray(savedGame.solution)
        || !Array.isArray(savedGame.puzzle)
        || !difficulties[savedGame.difficulty]) {
        localStorage.removeItem(SAVED_GAME_KEY);
        return null;
    }
    return savedGame;
}

function updateContinueButton() {
    continueButton.hidden = !getSavedGame();
}

function loadHistory() {
    const history = readLocalJson(HISTORY_KEY, []);
    return Array.isArray(history) ? history : [];
}

function loadPersonalBests() {
    const entries = readLocalJson(PERSONAL_BEST_KEY, []);
    return Array.isArray(entries) ? entries : [];
}

function renderPersonalBests() {
    const entries = loadPersonalBests();
    personalBestList.replaceChildren();

    if (entries.length === 0) {
        const empty = document.createElement("li");
        empty.className = "personal-best-empty";
        empty.textContent = translate("noHintRuns");
        personalBestList.append(empty);
        return;
    }

    entries.forEach((entry, index) => {
        const item = document.createElement("li");
        const medal = document.createElement("span");
        const time = document.createElement("strong");
        const difficulty = document.createElement("span");

        medal.className = `personal-best-medal medal-${index + 1}`;
        medal.textContent = ["🥇", "🥈", "🥉"][index];
        medal.setAttribute("aria-hidden", "true");
        time.textContent = formatTime(entry.elapsedSeconds);
        difficulty.textContent = window.youdokuI18n.translate(
            entry.difficulty,
            document.documentElement.lang
        );
        item.append(medal, difficulty, time);
        personalBestList.append(item);
    });
}

function renderHistory() {
    const history = loadHistory();
    historyList.replaceChildren();
    historyEmpty.hidden = history.length > 0;

    history.forEach((entry) => {
        const item = document.createElement("article");
        const difficulty = document.createElement("strong");
        const details = document.createElement("span");
        const time = document.createElement("span");
        item.className = "history-item";
        difficulty.textContent = window.youdokuI18n.translate(
            entry.difficulty,
            document.documentElement.lang
        );
        details.textContent = `${translate("historyMistakes")}: ${entry.mistakes}`;
        time.className = "history-time";
        time.textContent = formatTime(entry.elapsedSeconds);
        item.append(difficulty, details, time);
        historyList.append(item);
    });
}

function completeGame() {
    if (gameFinished) {
        return;
    }
    gameFinished = true;
    stopTimer();
    const history = loadHistory();
    history.unshift({
        difficulty: selectedDifficulty,
        elapsedSeconds,
        mistakes,
        hints: hintsUsed,
        completedAt: new Date().toISOString()
    });
    if (hintsUsed === 0) {
        const personalBests = loadPersonalBests();
        personalBests.push({
            difficulty: selectedDifficulty,
            elapsedSeconds,
            completedAt: new Date().toISOString()
        });
        personalBests.sort((left, right) => left.elapsedSeconds - right.elapsedSeconds);
        localStorage.setItem(PERSONAL_BEST_KEY, JSON.stringify(personalBests.slice(0, 3)));
    }
    recordLifetimeMetric("completed");
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 20)));
    localStorage.removeItem(SAVED_GAME_KEY);
    updateContinueButton();
    completionTime.textContent = formatTime(elapsedSeconds);
    renderPersonalBests();
    createConfetti();
    if (!completionDialog.open) {
        completionDialog.showModal();
    }
}

function createConfetti() {
    confetti.replaceChildren();
    for (let index = 0; index < 70; index += 1) {
        const piece = document.createElement("span");
        piece.style.setProperty("--x", `${Math.random() * 100}%`);
        piece.style.setProperty("--delay", `${Math.random() * 1.2}s`);
        piece.style.setProperty("--drift", `${-80 + Math.random() * 160}px`);
        piece.style.setProperty("--color", ["#67a9df", "#f4c95d", "#ef8d99", "#74c69d", "#9b8ed8"][index % 5]);
        confetti.append(piece);
    }
}

function showHistory() {
    renderHistory();
    showHistoryTab("history");
    startCard.hidden = true;
    historyPanel.hidden = false;
    closeHistoryButton.focus();
}

function showHistoryTab(tab) {
    const showHistoryContent = tab === "history";
    historyTabPanel.hidden = !showHistoryContent;
    statisticsTabPanel.hidden = showHistoryContent;
    historyTabButton.setAttribute("aria-selected", String(showHistoryContent));
    statisticsTabButton.setAttribute("aria-selected", String(!showHistoryContent));
    if (!showHistoryContent) {
        renderStatistics();
    }
}

function hideHistory() {
    historyPanel.hidden = true;
    startCard.hidden = false;
    historyButton.focus();
}

function restoreSavedGame(savedGame) {
    selectedDifficulty = savedGame.difficulty;
    puzzle = savedGame.puzzle.map((row) => [...row]);
    solution = savedGame.solution.map((row) => [...row]);
    board = savedGame.board.map((row) => [...row]);
    fixedCells = new Set(savedGame.fixedCells || []);
    actionHistory = Array.isArray(savedGame.actionHistory)
        ? savedGame.actionHistory
        : [];
    elapsedSeconds = Number(savedGame.elapsedSeconds) || 0;
    mistakes = Number(savedGame.mistakes) || 0;
    correctFirstGuesses = Number(savedGame.correctFirstGuesses) || 0;
    firstGuessAttempts = Number(savedGame.firstGuessAttempts) || 0;
    hintsUsed = Number(savedGame.hintsUsed) || 0;
    undoCount = Number(savedGame.undoCount) || 0;
    attemptedCells = new Set(savedGame.attemptedCells || []);
    accountedCurrentPlaytimeSeconds = elapsedSeconds;
    gameFinished = false;
    selectedCell = null;

    startCard.hidden = true;
    difficultyPanel.hidden = true;
    historyPanel.hidden = true;
    gamePanel.hidden = false;
    gameDifficulty.textContent = window.youdokuI18n.translate(
        selectedDifficulty,
        document.documentElement.lang
    );
    renderBoard();
    updateUndoButton();
    startTimer();
    gameBoard.querySelector(".grid-cell:not(.fixed)")?.focus();
}

function startGame() {
    difficultyPanel.hidden = true;
    startCard.hidden = true;
    gamePanel.hidden = false;
    gamePlayStatus.textContent = translate("generating");
    gameDifficulty.textContent = window.youdokuI18n.translate(
        selectedDifficulty,
        document.documentElement.lang
    );

    [puzzle, solution] = generatePuzzle(selectedDifficulty);
    board = puzzle.map((row) => [...row]);
    fixedCells = new Set();
    selectedCell = null;
    actionHistory = [];
    elapsedSeconds = 0;
    mistakes = 0;
    correctFirstGuesses = 0;
    firstGuessAttempts = 0;
    hintsUsed = 0;
    undoCount = 0;
    attemptedCells = new Set();
    accountedCurrentPlaytimeSeconds = 0;
    gameFinished = false;
    puzzle.forEach((row, rowIndex) => {
        row.forEach((value, colIndex) => {
            if (value !== 0) {
                fixedCells.add(`${rowIndex}-${colIndex}`);
            }
        });
    });
    renderBoard();
    updateUndoButton();
    startTimer();
    saveCurrentGame();
    gamePlayStatus.textContent = "";
    gameBoard.querySelector(".grid-cell:not(.fixed)")?.focus();
}

function renderBoard() {
    gameBoard.replaceChildren();
    gameBoard.setAttribute("aria-label", translate("boardLabel"));
    numberPads.forEach((pad) => pad.setAttribute("aria-label", translate("numberPadLabel")));
    gameTimer.setAttribute("aria-label", translate("timerLabel"));

    board.forEach((row, rowIndex) => {
        row.forEach((value, colIndex) => {
            const cell = document.createElement("button");
            const key = `${rowIndex}-${colIndex}`;
            cell.type = "button";
            cell.className = "grid-cell";
            cell.dataset.row = rowIndex;
            cell.dataset.col = colIndex;
            cell.textContent = value || "";
            cell.setAttribute("role", "gridcell");
            cell.setAttribute(
                "aria-label",
                translate("cellLabel")
                    .replace("{row}", rowIndex + 1)
                    .replace("{col}", colIndex + 1)
            );
            if (fixedCells.has(key)) {
                cell.classList.add("fixed");
                cell.disabled = true;
            } else if (value !== 0) {
                cell.classList.add("entered");
            }
            cell.addEventListener("click", () => selectCell(cell));
            gameBoard.append(cell);
        });
    });
    updateHighlights();
}

function selectCell(cell) {
    if (cell.classList.contains("fixed")) {
        return;
    }
    selectedCell = cell;
    updateHighlights();
}

function updateHighlights() {
    const cells = [...gameBoard.querySelectorAll(".grid-cell")];
    cells.forEach((cell) => cell.classList.remove("selected", "match", "conflict"));
    if (!selectedCell) {
        highlightConflicts();
        return;
    }
    const selectedValue = selectedCell.textContent;
    selectedCell.classList.add("selected");
    if (selectedValue && localStorage.getItem("youdoku-highlight") !== "false") {
        cells.forEach((cell) => {
            if (cell !== selectedCell && cell.textContent === selectedValue) {
                cell.classList.add("match");
            }
        });
    }
    highlightConflicts();
}

function highlightConflicts() {
    const conflictingKeys = new Set();

    for (let row = 0; row < 9; row += 1) {
        for (let col = 0; col < 9; col += 1) {
            const number = board[row][col];
            if (number === 0) {
                continue;
            }
            for (let otherCol = 0; otherCol < 9; otherCol += 1) {
                if (otherCol !== col && board[row][otherCol] === number) {
                    conflictingKeys.add(`${row}-${col}`);
                    conflictingKeys.add(`${row}-${otherCol}`);
                }
            }
            for (let otherRow = 0; otherRow < 9; otherRow += 1) {
                if (otherRow !== row && board[otherRow][col] === number) {
                    conflictingKeys.add(`${row}-${col}`);
                    conflictingKeys.add(`${otherRow}-${col}`);
                }
            }

            const boxRow = Math.floor(row / 3) * 3;
            const boxCol = Math.floor(col / 3) * 3;
            for (let boxCurrentRow = boxRow; boxCurrentRow < boxRow + 3; boxCurrentRow += 1) {
                for (let boxCurrentCol = boxCol; boxCurrentCol < boxCol + 3; boxCurrentCol += 1) {
                    if ((boxCurrentRow !== row || boxCurrentCol !== col)
                        && board[boxCurrentRow][boxCurrentCol] === number) {
                        conflictingKeys.add(`${row}-${col}`);
                        conflictingKeys.add(`${boxCurrentRow}-${boxCurrentCol}`);
                    }
                }
            }
        }
    }

    conflictingKeys.forEach((key) => {
        const [row, col] = key.split("-");
        gameBoard.querySelector(
            `.grid-cell[data-row="${row}"][data-col="${col}"]`
        )?.classList.add("conflict");
    });
}

function setNumber(number) {
    if (!selectedCell) {
        gamePlayStatus.textContent = translate("selectCell");
        return;
    }
    const row = Number(selectedCell.dataset.row);
    const col = Number(selectedCell.dataset.col);
    saveAction();
    board[row][col] = number;
    selectedCell.textContent = number || "";
    selectedCell.classList.remove("incorrect");
    if (number === 0) {
        selectedCell.classList.remove("entered");
    } else {
        selectedCell.classList.add("entered");
    }

    if (number !== 0 && !attemptedCells.has(`${row}-${col}`)) {
        attemptedCells.add(`${row}-${col}`);
        firstGuessAttempts += 1;
        recordLifetimeMetric("firstGuessAttempts");
        if (number === solution[row][col]) {
            correctFirstGuesses += 1;
            recordLifetimeMetric("correctFirstGuesses");
        }
    }

    if (number !== 0 && number !== solution[row][col]) {
        mistakes += 1;
        recordLifetimeMetric("mistakes");
        selectedCell.classList.add("incorrect");
        gamePlayStatus.textContent = "";
        updateHighlights();
    } else {
        gamePlayStatus.textContent = "";
        updateHighlights();
    }

    if (isSolved()) {
        gamePlayStatus.textContent = translate("completed");
        completeGame();
    } else {
        saveCurrentGame();
    }
    updateUndoButton();
}

function saveAction() {
    actionHistory.push({
        board: board.map((row) => [...row]),
        fixedCells: [...fixedCells],
        mistakes,
        selectedCell: selectedCell
            ? `${selectedCell.dataset.row}-${selectedCell.dataset.col}`
            : null
    });
}

function updateUndoButton() {
    undoButton.disabled = actionHistory.length === 0;
}

function undoLastAction() {
    const previousAction = actionHistory.pop();
    if (!previousAction) {
        return;
    }
    board = previousAction.board.map((row) => [...row]);
    fixedCells = new Set(previousAction.fixedCells);
    mistakes = previousAction.mistakes;
    undoCount += 1;
    recordLifetimeMetric("undo");
    selectedCell = null;
    renderBoard();
    if (previousAction.selectedCell) {
        const [row, col] = previousAction.selectedCell.split("-");
        selectedCell = gameBoard.querySelector(
            `.grid-cell[data-row="${row}"][data-col="${col}"]`
        );
        updateHighlights();
    }
    gamePlayStatus.textContent = translate("undone");
    updateUndoButton();
    saveCurrentGame();
}

function isSolved() {
    for (let row = 0; row < 9; row += 1) {
        for (let col = 0; col < 9; col += 1) {
            const number = board[row][col];
            if (number === 0 || number !== solution[row][col]) {
                return false;
            }
        }
    }
    return true;
}

numberPads.forEach((pad) => {
    pad.addEventListener("click", (event) => {
        const button = event.target.closest("[data-number]");
        if (button) {
            setNumber(Number(button.dataset.number));
        }
    });
});

hintButton.addEventListener("click", () => {
    if (!selectedCell) {
        gamePlayStatus.textContent = translate("selectCell");
        return;
    }
    const row = Number(selectedCell.dataset.row);
    const col = Number(selectedCell.dataset.col);
    saveAction();
    const number = solution[row][col];
    hintsUsed += 1;
    recordLifetimeMetric("hints");
    board[row][col] = number;
    selectedCell.textContent = number;
    selectedCell.classList.add("fixed", "hinted");
    selectedCell.disabled = true;
    fixedCells.add(`${row}-${col}`);
    selectedCell = null;
    updateHighlights();
    gamePlayStatus.textContent = translate("hintUsed");
    if (isSolved()) {
        gamePlayStatus.textContent = translate("completed");
        completeGame();
    } else {
        saveCurrentGame();
    }
    updateUndoButton();
});

undoButton.addEventListener("click", undoLastAction);
anotherRoundButton.addEventListener("click", () => {
    completionDialog.close();
    gamePanel.hidden = true;
    difficultyPanel.hidden = false;
    startCard.hidden = true;
    difficultyButtons[0].focus();
});
completionMenuButton.addEventListener("click", () => {
    completionDialog.close();
    goToMenu();
});

historyTabButton.addEventListener("click", () => showHistoryTab("history"));
statisticsTabButton.addEventListener("click", () => showHistoryTab("statistics"));

continueButton.addEventListener("click", () => {
    const savedGame = getSavedGame();
    if (savedGame) {
        restoreSavedGame(savedGame);
    }
});

historyButton.addEventListener("click", showHistory);
closeHistoryButton.addEventListener("click", hideHistory);

document.addEventListener("keydown", (event) => {
    if (gamePanel.hidden || !selectedCell) {
        return;
    }
    if (/^[1-9]$/.test(event.key)) {
        event.preventDefault();
        setNumber(Number(event.key));
    } else if (event.key === "Backspace" || event.key === "Delete") {
        event.preventDefault();
        setNumber(0);
    }
});

function goToMenu() {
    stopTimer();
    saveCurrentGame();
    gamePanel.hidden = true;
    startCard.hidden = false;
    updateContinueButton();
    newGameButton.focus();
}

restartButton.addEventListener("click", startGame);
menuButton.addEventListener("click", goToMenu);
backToMenuButton.addEventListener("click", goToMenu);

window.addEventListener("beforeunload", () => {
    if (!gamePanel.hidden) {
        saveCurrentGame();
    }
});

document.addEventListener("visibilitychange", () => {
    if (document.hidden && !gamePanel.hidden) {
        saveCurrentGame();
    }
});

updateContinueButton();
renderHistory();
