const BOARD_SIZE = 15;
let board = [];
let currentPlayer = 'black';
let gameOver = false;

function initGame() {
    board = [];
    for (let i = 0; i < BOARD_SIZE; i++) {
        board[i] = [];
        for (let j = 0; j < BOARD_SIZE; j++) {
            board[i][j] = null;
        }
    }
    currentPlayer = 'black';
    gameOver = false;
    renderBoard();
    updatePlayerDisplay();
    document.getElementById('winner').textContent = '';
    document.getElementById('winner').classList.remove('show');
}

function renderBoard() {
    const boardElement = document.getElementById('board');
    boardElement.innerHTML = '';
    
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.row = i;
            cell.dataset.col = j;
            
            if (board[i][j]) {
                const piece = document.createElement('div');
                piece.className = `piece piece-${board[i][j]}`;
                cell.appendChild(piece);
            }
            
            cell.addEventListener('click', () => handleCellClick(i, j));
            boardElement.appendChild(cell);
        }
    }
}

function handleCellClick(row, col) {
    if (gameOver || board[row][col]) {
        return;
    }
    
    board[row][col] = currentPlayer;
    renderBoard();
    
    if (checkWin(row, col)) {
        gameOver = true;
        const winnerText = currentPlayer === 'black' ? '黑棋' : '白棋';
        const winnerElement = document.getElementById('winner');
        winnerElement.textContent = `恭喜！${winnerText}获胜！`;
        winnerElement.classList.add('show');
        return;
    }
    
    if (checkDraw()) {
        gameOver = true;
        document.getElementById('winner').textContent = '平局！';
        document.getElementById('winner').classList.add('show');
        return;
    }
    
    currentPlayer = currentPlayer === 'black' ? 'white' : 'black';
    updatePlayerDisplay();
}

function checkWin(row, col) {
    const directions = [
        [[0, 1], [0, -1]],
        [[1, 0], [-1, 0]],
        [[1, 1], [-1, -1]],
        [[1, -1], [-1, 1]]
    ];
    
    for (const [dir1, dir2] of directions) {
        let count = 1;
        
        count += countInDirection(row, col, dir1[0], dir1[1]);
        count += countInDirection(row, col, dir2[0], dir2[1]);
        
        if (count >= 5) {
            return true;
        }
    }
    
    return false;
}

function countInDirection(row, col, dx, dy) {
    let count = 0;
    let x = row + dx;
    let y = col + dy;
    
    while (
        x >= 0 && x < BOARD_SIZE &&
        y >= 0 && y < BOARD_SIZE &&
        board[x][y] === currentPlayer
    ) {
        count++;
        x += dx;
        y += dy;
    }
    
    return count;
}

function checkDraw() {
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (!board[i][j]) {
                return false;
            }
        }
    }
    return true;
}

function updatePlayerDisplay() {
    const playerElement = document.getElementById('player');
    const playerText = currentPlayer === 'black' ? '● 黑棋' : '○ 白棋';
    playerElement.textContent = playerText;
    playerElement.className = `player-${currentPlayer}`;
}

document.getElementById('restart').addEventListener('click', initGame);

initGame();
