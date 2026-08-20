class SudokuSolver {

  validate(puzzleString) {
    if (!puzzleString || puzzleString.length !== 81) {
      return { error: 'Expected puzzle to be 81 characters long' };
    }
    if (/[^1-9.]/.test(puzzleString)) {
      return { error: 'Invalid characters in puzzle' };
    }
    return puzzleString;
  }

  checkRowPlacement(puzzleString, row, column, value) {
    const start = row * 9;
    for (let i = 0; i < 9; i++) {
      if (i !== column && puzzleString[start + i] === value) {
        return false;
      }
    }
    return true;
  }

  checkColPlacement(puzzleString, row, column, value) {
    for (let i = 0; i < 9; i++) {
      if (i !== row && puzzleString[i * 9 + column] === value) {
        return false;
      }
    }
    return true;
  }

  checkRegionPlacement(puzzleString, row, column, value) {
    const regionRow = Math.floor(row / 3) * 3;
    const regionCol = Math.floor(column / 3) * 3;
    for (let r = regionRow; r < regionRow + 3; r++) {
      for (let c = regionCol; c < regionCol + 3; c++) {
        if ((r !== row || c !== column) && puzzleString[r * 9 + c] === value) {
          return false;
        }
      }
    }
    return true;
  }

  _hasConflicts(puzzleString) {
    for (let i = 0; i < 81; i++) {
      if (puzzleString[i] !== '.') {
        const row = Math.floor(i / 9);
        const column = i % 9;
        const value = puzzleString[i];
        if (!this.checkRowPlacement(puzzleString, row, column, value) ||
            !this.checkColPlacement(puzzleString, row, column, value) ||
            !this.checkRegionPlacement(puzzleString, row, column, value)) {
          return true;
        }
      }
    }
    return false;
  }

  _solve(grid) {
    const empty = grid.indexOf('.');
    if (empty === -1) {
      return grid;
    }
    const row = Math.floor(empty / 9);
    const column = empty % 9;
    for (let v = 1; v <= 9; v++) {
      const value = String(v);
      if (this.checkRowPlacement(grid.join(''), row, column, value) &&
          this.checkColPlacement(grid.join(''), row, column, value) &&
          this.checkRegionPlacement(grid.join(''), row, column, value)) {
        grid[empty] = value;
        const result = this._solve(grid);
        if (result) {
          return result;
        }
        grid[empty] = '.';
      }
    }
    return false;
  }

  solve(puzzleString) {
    const validation = this.validate(puzzleString);
    if (validation.error) {
      return false;
    }
    if (this._hasConflicts(puzzleString)) {
      return false;
    }
    const result = this._solve(puzzleString.split(''));
    return result ? result.join('') : false;
  }

}

module.exports = SudokuSolver;