
let number = Number(prompt("Введите число от 1 до 10:"));

if (number < 1 || number > 10 || !Number.isInteger(number)) {
    alert("Ошибка! Число должно быть от 1 до 10.");
} else {
    let mode = Number(prompt(
        "Выберите режим работы:\n" +
        "1 — Обычная таблица умножения\n" +
        "2 — Таблица в обратном порядке\n" +
        "3 — Только с чётными множителями\n" +
        "4 — Полная таблица умножения"
    ));

    let result = "";

    switch (mode) {
        case 1:
            for (let i = 1; i <= 10; i++) {
                result += `${number} × ${i} = ${number * i}\n`;
            }
            break;

        case 2:
            let i = 10;
            while (i >= 1) {
                result += `${number} × ${i} = ${number * i}\n`;
                i--;
            }
            break;

        case 3:
            for (let i = 1; i <= 10; i++) {
                if (i % 2 !== 0) {
                    continue;
                }
                result += `${number} × ${i} = ${number * i}\n`;
            }
            break;

        case 4:
            for (let i = 1; i <= number; i++) {
                for (let j = 1; j <= 10; j++) {
                    result += `${i} × ${j} = ${i * j}\n`;
                }
                result += "\n";
            }
            break;

        default:
            alert("Ошибка! Такого режима не существует.");
    }

    if (result !== "") {
        alert(result);
    }
}
