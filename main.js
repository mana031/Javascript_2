const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons');
const acButton = document.getElementById('ac');
const equalButton = document.getElementById('equal');

let currentInput = '0';
let shouldResetDisplay = false;

// ディスプレイ更新
function updateDisplay() {
    display.textContent = currentInput;
}

// 小数点連続入力防止
function hasDecimalInCurrentNumber() {
    const lastOperatorIndex = Math.max(
        currentInput.lastIndexOf('+'),
        currentInput.lastIndexOf('-'),
        currentInput.lastIndexOf('×'),
        currentInput.lastIndexOf('÷')
    );
    
    const currentNumber = lastOperatorIndex === -1 
        ? currentInput 
        : currentInput.substring(lastOperatorIndex + 1);
    
    return currentNumber.includes('.');
}

// 数字・00・小数点の処理
function handleNumber(value) {
    if (shouldResetDisplay) {
        currentInput = value === "00" ? "0" : value;
        shouldResetDisplay = false;
    } else {
        if (value === "00") {
            // 最初（0の状態）のときは「0」のままにする
            if (currentInput === "0") {
                return;                    // 何もしない（00を無視）
            }
            // それ以外は00を追加
            currentInput += "00";
        } 
        else if (value === '.') {
            if (hasDecimalInCurrentNumber()) return;   // 小数点連続防止
            
            if (currentInput === '0' || currentInput === '') {
                currentInput = '0.';
                updateDisplay();
                return;
            }
            currentInput += '.';
        } 
        else {  // 1〜9 の数字
            if (currentInput === '0') {
                currentInput = value;
            } else {
                currentInput += value;
            }
        }
    }
    updateDisplay();
}

// 演算子の処理
function handleOperator(operator) {
    if (shouldResetDisplay) shouldResetDisplay = false;
    
    if (/[+\-×÷]$/.test(currentInput)) {
        currentInput = currentInput.slice(0, -1) + operator;
    } else {
        currentInput += operator;
    }
    updateDisplay();
}

// 計算実行
function calculate() {
    try {
        let expression = currentInput
            .replace(/×/g, '*')
            .replace(/÷/g, '/');
        
        if (expression === '' || /[+\-*/.]$/.test(expression)) {
            return;
        }
        
        let result = eval(expression);
        
        if (Number.isInteger(result)) {
            currentInput = result.toString();
        } else {
            currentInput = parseFloat(result.toFixed(8)).toString();
        }
    } catch (error) {
        currentInput = 'Error';
    }
    
    shouldResetDisplay = true;
    updateDisplay();
}

// クリア
function clearCalculator() {
    currentInput = '0';
    shouldResetDisplay = false;
    updateDisplay();
}

// ボタンクリック
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');
        
        if (!isNaN(value) || value === '.' || value === '00') {
            handleNumber(value);
        } else if (['+', '-', '×', '÷'].includes(value)) {
            handleOperator(value);
        } else if (value === '=') {
            calculate();
        }
    });
});

acButton.addEventListener('click', clearCalculator);
equalButton.addEventListener('click', calculate);

// 初期化
updateDisplay();