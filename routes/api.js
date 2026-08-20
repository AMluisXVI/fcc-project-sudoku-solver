'use strict';

const SudokuSolver = require('../controllers/sudoku-solver.js');

module.exports = function (app) {

  let solver = new SudokuSolver();

  app.route('/api/check')
    .post((req, res) => {
      const puzzle = req.body.puzzle;
      const coordinate = req.body.coordinate;
      const value = req.body.value;

      if (!puzzle || !coordinate || !value) {
        return res.json({ error: 'Required field(s) missing' });
      }

      const validation = solver.validate(puzzle);
      if (validation.error) {
        return res.json({ error: validation.error });
      }

      if (!/^[A-Ia-i][1-9]$/.test(coordinate)) {
        return res.json({ error: 'Invalid coordinate' });
      }

      if (!/^[1-9]$/.test(value)) {
        return res.json({ error: 'Invalid value' });
      }

      const row = coordinate.toUpperCase().charCodeAt(0) - 65;
      const column = parseInt(coordinate[1], 10) - 1;

      const rowValid = solver.checkRowPlacement(puzzle, row, column, value);
      const colValid = solver.checkColPlacement(puzzle, row, column, value);
      const regionValid = solver.checkRegionPlacement(puzzle, row, column, value);

      if (!rowValid || !colValid || !regionValid) {
        const conflict = [];
        if (!rowValid) conflict.push('row');
        if (!colValid) conflict.push('column');
        if (!regionValid) conflict.push('region');
        return res.json({ valid: false, conflict: conflict });
      }

      res.json({ valid: true });
    });

  app.route('/api/solve')
    .post((req, res) => {
      const puzzle = req.body.puzzle;

      if (!puzzle) {
        return res.json({ error: 'Required field missing' });
      }

      const validation = solver.validate(puzzle);
      if (validation.error) {
        return res.json({ error: validation.error });
      }

      const solution = solver.solve(puzzle);
      if (!solution) {
        return res.json({ error: 'Puzzle cannot be solved' });
      }

      res.json({ solution: solution });
    });

};