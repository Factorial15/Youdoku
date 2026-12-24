"""Sudoku logic for Youdoku."""

import random

SIZE = 9
BOX_SIZE = 3

# Approximate number of clues left for each difficulty.
DIFFICULTIES = {
    "easy": 40,
    "medium": 35,
    "advanced": 31,
    "hard": 27,
    "hell": 24,
}


def is_valid_move(board, row, col, number):
    """Check whether a number can be placed in a cell."""

    # Check the row.
    for c in range(SIZE):
        if c != col and board[row][c] == number:
            return False

    # Check the column.
    for r in range(SIZE):
        if r != row and board[r][col] == number:
            return False

    # Check the 3x3 box.
    box_row = (row // BOX_SIZE) * BOX_SIZE
    box_col = (col // BOX_SIZE) * BOX_SIZE

    for r in range(box_row, box_row + BOX_SIZE):
        for c in range(box_col, box_col + BOX_SIZE):
            if (r, c) != (row, col) and board[r][c] == number:
                return False

    return True


def find_empty_cell(board):
    """Find the next empty cell. Return None if the board is full."""

    for row in range(SIZE):
        for col in range(SIZE):
            if board[row][col] == 0:
                return row, col

    return None


def solve_sudoku(board):
    """Solve a Sudoku board using backtracking."""

    empty = find_empty_cell(board)

    if empty is None:
        return True

    row, col = empty

    numbers = list(range(1, 10))
    random.shuffle(numbers)

    for number in numbers:
        if is_valid_move(board, row, col, number):
            board[row][col] = number

            if solve_sudoku(board):
                return True

            # Undo the move if it leads to a dead end.
            board[row][col] = 0

    return False


def count_solutions(board, limit=2):
    """Count solutions, stopping once the limit is reached."""

    empty = find_empty_cell(board)

    if empty is None:
        return 1

    row, col = empty
    total = 0

    for number in range(1, 10):
        if is_valid_move(board, row, col, number):
            board[row][col] = number

            total += count_solutions(board, limit - total)

            board[row][col] = 0

            if total >= limit:
                return total

    return total


def generate_solution():
    """Generate a completely filled, valid Sudoku board."""

    board = [[0 for _ in range(SIZE)] for _ in range(SIZE)]
    solve_sudoku(board)
    return board


def generate_puzzle(difficulty="easy"):
    """Generate a Sudoku puzzle with one unique solution."""

    if difficulty not in DIFFICULTIES:
        raise ValueError(
            f"Unknown difficulty: {difficulty}. "
            f"Choose from {', '.join(DIFFICULTIES)}."
        )

    solution = generate_solution()

    # Work on a separate copy so the solution stays intact.
    puzzle = [row[:] for row in solution]

    target_clues = DIFFICULTIES[difficulty]

    # Try removing cells in a random order.
    cells = [(r, c) for r in range(SIZE) for c in range(SIZE)]
    random.shuffle(cells)

    clues = SIZE * SIZE

    for row, col in cells:
        if clues <= target_clues:
            break

        old_number = puzzle[row][col]
        puzzle[row][col] = 0

        # Keep the removal only if the puzzle still has one solution.
        test_board = [r[:] for r in puzzle]

        if count_solutions(test_board) != 1:
            puzzle[row][col] = old_number
        else:
            clues -= 1

    return puzzle, solution


def is_solved(board):
    """Check whether the board is full and follows Sudoku rules."""

    if find_empty_cell(board) is not None:
        return False

    for row in range(SIZE):
        for col in range(SIZE):
            number = board[row][col]

            if not is_valid_move(board, row, col, number):
                return False

    return True


def print_board(board):
    """Print a Sudoku board in a readable format."""

    for row in range(SIZE):
        if row in (3, 6):
            print("------+-------+------")

        line = []

        for col in range(SIZE):
            number = board[row][col]
            line.append(str(number) if number != 0 else ".")

            if col in (2, 5):
                line.append("|")

        print(" ".join(line))


if __name__ == "__main__":
    puzzle, solution = generate_puzzle("easy")

    print("Your Sudoku puzzle:")
    print_board(puzzle)

    print("\nSolution:")
    print_board(solution)
