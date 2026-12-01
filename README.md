<div align="center">

<img src=".github/readme/header.svg" width="100%" alt="🚀 Sudoku Solver"/>

</div>

**FCC Quality Assurance Project**

API que valida, resuelve y verifica el juego de sudoku 9x9 usando backtracking. Corresponde al proyecto "Sudoku Solver" del certificado Quality Assurance de freeCodeCamp.

API that validates, solves and checks 9x9 sudoku puzzles using backtracking. It implements the "Sudoku Solver" project of the freeCodeCamp Quality Assurance certificate.

![Node.js](https://img.shields.io/badge/Node.js-000000?style=flat-square&logo=nodedotjs&logoColor=e6edf3)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=e6edf3)
![JavaScript](https://img.shields.io/badge/JavaScript-000000?style=flat-square&logo=javascript&logoColor=e6edf3)
![Mocha](https://img.shields.io/badge/Mocha-000000?style=flat-square&logo=mocha&logoColor=e6edf3)
![Chai](https://img.shields.io/badge/Chai-000000?style=flat-square&logo=chai&logoColor=e6edf3)
![freeCodeCamp](https://img.shields.io/badge/freeCodeCamp-000000?style=flat-square&logo=freecodecamp&logoColor=e6edf3)
[![Tests](https://github.com/AMluisXVI/fcc-project-sudoku-solver/actions/workflows/tests.yml/badge.svg)](https://github.com/AMluisXVI/fcc-project-sudoku-solver/actions/workflows/tests.yml)
![tests](https://img.shields.io/badge/tests-26%2F26-39d353?style=flat-square&labelColor=000000)

<a id="-características--features"></a>
<img src=".github/readme/s01.svg" width="100%" alt="Características / Features"/>


- Resolución de puzzles de 81 caracteres (`1-9` y `.`) mediante backtracking.
- Validación de largo, caracteres y conflictos en celdas fijas antes de resolver.
- Check de una jugada por fila, columna y región 3x3.
- Reporte de conflictos detallado: `row`, `column`, `region`.

- Solves 81-character puzzles (`1-9` and `.`) via backtracking.
- Validates length, characters and conflicts in given cells before solving.
- Checks a single move against row, column and 3x3 region.
- Detailed conflict report: `row`, `column`, `region`.

<a id="-inicio-rápido--quick-start"></a>
<img src=".github/readme/s02.svg" width="100%" alt="Inicio rápido / Quick Start"/>


```bash
npm install
cp sample.env .env
npm start
```

Luego abre `http://localhost:3000`.

Then open `http://localhost:3000`.

> 💡 El `sample.env` ya incluye `PORT=3000`. Para correr los tests, activa `NODE_ENV=test` en `.env`.
>
> 💡 `sample.env` already includes `PORT=3000`. To run the tests, enable `NODE_ENV=test` in `.env`.

<a id="-configuración--configuration"></a>
<img src=".github/readme/s03.svg" width="100%" alt="Configuración / Configuration"/>


| 🔧 Variable | 📝 Uso / Usage |
|----------|-------------|
| `PORT` | Puerto del servidor (por defecto `3000`) / Server port (default `3000`). |
| `NODE_ENV=test` | Activa el runner de tests y el endpoint `/_api/get-tests`, que freeCodeCamp usa para leer los resultados / Enables the test runner and the `/_api/get-tests` endpoint used by freeCodeCamp to read results. |

<a id="-api"></a>
<img src=".github/readme/s04.svg" width="100%" alt="API"/>


Ambos endpoints reciben JSON y devuelven JSON. / Both endpoints receive and return JSON.

### 📥 POST /api/solve

Resuelve un puzzle. / Solves a puzzle.

Request body / Request body:

```json
{"puzzle":"1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37."}
```

Response / Respuesta:

```json
{"solution":"135762984946381257728459613694517832812936745357824196473298561581673429269145378"}
```

### 📥 POST /api/check

Verifica si un valor es válido en una coordenada. / Checks whether a value is valid at a coordinate.

| 🔑 Campo / Field | 📝 Descripción |
|---------------|-------------|
| `puzzle` | Puzzle de 81 caracteres / 81-character puzzle |
| `coordinate` | Coordenada de `A1` a `I9` / Coordinate from `A1` to `I9` |
| `value` | Dígito de `1` a `9` / Digit from `1` to `9` |

Request body / Request body:

```json
{"puzzle":"..9..5.1.85.4....2432......1...69.83.9.....6.62.71...9......1945....4.37.4.3..6..","coordinate":"A1","value":"5"}
```

Respuesta válida / Valid response:

```json
{"valid":true}
```

Respuesta con conflicto / Conflict response:

```json
{"valid":false,"conflict":["row","column","region"]}
```

### ❌ Errores / Errors

| Caso / Case | Respuesta / Response |
|-------------|----------------------|
| `POST /api/solve` sin `puzzle` | `{"error":"Required field missing"}` |
| `POST /api/check` sin `puzzle`, `coordinate` o `value` | `{"error":"Required field(s) missing"}` |
| Caracteres inválidos en el puzzle / Invalid characters in puzzle | `{"error":"Invalid characters in puzzle"}` |
| Largo distinto de 81 / Length not equal to 81 | `{"error":"Expected puzzle to be 81 characters long"}` |
| Coordenada inválida / Invalid coordinate | `{"error":"Invalid coordinate"}` |
| Valor inválido / Invalid value | `{"error":"Invalid value"}` |
| Puzzle no resoluble / Unsolvable puzzle | `{"error":"Puzzle cannot be solved"}` |

<a id="-tests--pruebas"></a>
<img src=".github/readme/s05.svg" width="100%" alt="Tests / Pruebas"/>


```bash
npm test
```

Necesita `NODE_ENV=test` en `.env`. / Requires `NODE_ENV=test` in `.env`.

Resultado: **12 unit tests + 14 functional tests = 26 passing**.

Result: **12 unit tests + 14 functional tests = 26 passing**.

> 💡 freeCodeCamp lee los resultados vía `/_api/get-tests` cuando el servidor corre con `NODE_ENV=test`.
>
> 💡 freeCodeCamp reads the results via `/_api/get-tests` when the server runs with `NODE_ENV=test`.

---

En cada push y pull request, GitHub Actions ejecuta `npm test` (`.github/workflows/tests.yml`).

On every push and pull request, GitHub Actions runs `npm test` (`.github/workflows/tests.yml`).

<a id="-estructura--file-structure"></a>
<img src=".github/readme/s06.svg" width="100%" alt="Estructura / File structure"/>


| 📄 Archivo / File | 📝 Descripción |
|----------------|-------------|
| `controllers/sudoku-solver.js` | Validación, checks por fila/columna/región y backtracking / Validation, row/column/region checks and backtracking. |
| `controllers/puzzle-strings.js` | Puzzles de ejemplo (módulo ESM) / Sample puzzles (ESM module). |
| `routes/api.js` | Endpoints `POST /api/solve` y `POST /api/check` / `POST /api/solve` and `POST /api/check` endpoints. |
| `tests/1_unit-tests.js` | Unit tests del solver / Solver unit tests. |
| `tests/2_functional-tests.js` | Functional tests de los endpoints / Endpoint functional tests. |

<a id="-notas-técnicas--technical-notes"></a>
<img src=".github/readme/s07.svg" width="100%" alt="Notas técnicas / Technical notes"/>


**ES:** El solver detecta conflictos en celdas fijas con `_hasConflicts` ANTES de ejecutar el backtracking; de otro modo, puzzles con duplicados en filas dadas "resolverían" y producirían una solución inválida. En `/api/check`, los checks de fila, columna y región ignoran la celda propia (`i !== column`, `i !== row`, etc.), replicando el comportamiento que fCC espera: colocar un valor ya presente en la misma celda da `valid: true`. `puzzle-strings.js` está escrito como ESM y el test runner de chai no carga Babel, por eso los tests traen las strings de puzzle inline en lugar de importarlas.

**EN:** The solver detects conflicts in given cells with `_hasConflicts` BEFORE running backtracking; otherwise puzzles with duplicates in given rows would "solve" into an invalid solution. In `/api/check`, the row, column and region checks ignore the cell itself (`i !== column`, `i !== row`, etc.), replicating the behavior fCC expects: placing a value already present in the same cell returns `valid: true`. `puzzle-strings.js` is written as ESM and the chai test runner does not load Babel, so the tests carry the puzzle strings inline instead of importing them.

<a id="-enlaces--links"></a>
<img src=".github/readme/s08.svg" width="100%" alt="Enlaces / Links"/>


[![Challenge](https://img.shields.io/badge/Challenge-freeCodeCamp-e6edf3?style=flat-square&logo=freecodecamp&logoColor=e6edf3&labelColor=000000)](https://www.freecodecamp.org/learn/quality-assurance/quality-assurance-projects/sudoku-solver)
[![Repo](https://img.shields.io/badge/Repo-GitHub-e6edf3?style=flat-square&logo=github&logoColor=e6edf3&labelColor=000000)](https://github.com/AMluisXVI/fcc-project-sudoku-solver)

<br>

<div align="center">

<a href="https://github.com/AMluisXVI"><img src="https://img.shields.io/badge/MORE_PROJECTS-000000?style=flat-square&logo=github&logoColor=e6edf3"/></a>
<a href="https://amluisxvi.github.io"><img src="https://img.shields.io/badge/PORTFOLIO-000000?style=flat-square&logo=googlechrome&logoColor=e6edf3"/></a>
<a href="https://www.linkedin.com/in/amluis16/"><img src="https://img.shields.io/badge/LINKEDIN-000000?style=flat-square&logo=linkedin&logoColor=e6edf3"/></a>

<br><br>
<img src=".github/readme/footer.svg" width="100%"/>

</div>
