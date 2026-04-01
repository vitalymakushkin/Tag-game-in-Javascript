// Инициализируем холст
const canvas = document.getElementById('myCanvas');	
const ctx = canvas.getContext('2d');
const img = new Image();

// Надписи
const start_game1 = "Выберите уровень сложности, кликнув мышкой по соответствующей надписи:";
const start_game2 = "Select difficulty level by clicking mouse on text below:";
const start_game3 = "Легкий (Beginner)";
const start_game4 = "Стандартный (Experienced)";
const start_game5 = "Сложный (Hard)";
const start_game6 = "Невозможный (Awesome)";
const Stats1 = "Осталось времени (Time left):";
const Stats2r = "Нажмите Space, чтобы увидеть требуемую картинку.";
const Stats2e = "Press Space to see required picture.";
const Stats3r = "В собранной картинке пустая ячейка находится в правом верхнем углу.";
const Stats3e = "In assembled picture empty cell must be in the right top corner.";
const Stats4r = "Вы выиграли! Нажмите Escape для выхода из программы.";
const Stats4e = "You win! Press Escape to exit programm.";
const Stats5r = "Вы проиграли! Нажмите Escape для выхода из программы.";
const Stats5e = "You lose! Press Escape to exit programm.";

// Объявляем переменные
let start = 0, PtX, PtY, MAX, STEP, in_rectangle, win, show_picture, empty_cell, time_left;

// Инициализируем массив
let array = new Array();	

// Загружаем картинку 
function LOAD_PICTURE() {
	if (MAX == 5) img.src = "Pics/pic1.jpg";
	if (MAX == 7) img.src = "Pics/pic2.jpg";
	if (MAX == 10) img.src = "Pics/pic3.jpg";
	if (MAX == 14) img.src = "Pics/pic4.jpg";
}

// Присваиваем значения переменным
function SET_VARIABLES() {
	in_rectangle = 0;
	PtX = 0;
	PtY = 0;
	win = 0;
	show_picture = 0;
	time_left = MAX * MAX * 2000; // = 999999;
	STEP = Math.trunc(1000 / MAX);
	empty_cell = (MAX - 1) * MAX + 1;
	
	// Инициализируем массив
	array = Array.from({ length: MAX }, (_, i) => Array.from({ length: MAX }, (_, j) => j + 1 + i * MAX) )
	//for (let i = 0; i < MAX; i++) for (let j = 0; j < MAX; j++) array[i][j] = 0;
}

// Функция заполнения массива
function SET_ARRAY() {
	let i, j, a, temp, count = 1, xx = MAX - 1, yy = 0;
	
	for (i = 0; i < MAX; i++) for (j = 0; j < MAX; j++) array[i][j] = count++;
	
	// Просто перемешать все ячейки пятнашек нельзя - при некоторых комбинациях перемешивания пятнашки не соберутся, поэтому
	// "разберем" пятнашки, а именно: возьмем правую верхнюю ячейку и поменяем ее местами с соседней ячейкой MAX^3 раз 
	// в произвольном направлении: вверх, вниз, вправо, влево
	
	for (i = 0; i < MAX * MAX * MAX; i++) {
		a = Math.trunc(Math.random() * 4);
		// меняем местами с верхней ячейкой
		if (a == 0 && yy > 0) {
			temp = array[xx][yy - 1];
			array[xx][yy - 1] = array[xx][yy];
			array[xx][yy] = temp;
			yy--;
		}
		// меняем местами с правой ячейкой
		if (a == 1 && xx < MAX - 1) {
			temp = array[xx + 1][yy];
			array[xx + 1][yy] = array[xx][yy];
			array[xx][yy] = temp;
			xx++;
		}
		// меняем местами с нижней ячейкой
		if (a == 2 && yy < MAX - 1) {
			temp = array[xx][yy + 1];
			array[xx][yy + 1] = array[xx][yy];
			array[xx][yy] = temp;
			yy++;
		}
		// меняем местами с левой ячейкой
		if (a == 3 && xx > 0) {
			temp = array[xx - 1][yy];
			array[xx - 1][yy] = array[xx][yy];
			array[xx][yy] = temp;
			xx--;
		}
	}
	
	//console.log(array);
	//temp = array[MAX - 1][0];
	//array[MAX - 1][0] = array[MAX - 1][1];
	//array[MAX - 1][1] = temp;
}

// Функция проверки условий выигрыша
function CHECK_WIN_CONDITIONS() {
	let i, j, count = 1, match = 0;
	for (i = 0; i < MAX; i++) for (j = 0; j < MAX; j++) if (array[i][j] == count++) match++;
	if (match == MAX * MAX) return 1;
	else return 0;
}	

// Функция отрисовки холста
function DRAW_SCREEN() {
	let i, j, X, Y;
	
	if (win == 0) time_left--;
	if (time_left == 0) win = -1;
	
	if (start == 0) {
		in_rectangle = 0;
		if (PtX >= 400 && PtX <= 630 && PtY >= canvas.height / 2 - 10 && PtY < canvas.height / 2 + 30) in_rectangle = 1;
		if (PtX >= 345 && PtX <= 680 && PtY >= canvas.height / 2 + 30 && PtY < canvas.height / 2 + 70) in_rectangle = 2;
		if (PtX >= 410 && PtX <= 610 && PtY >= canvas.height / 2 + 70 && PtY < canvas.height / 2 + 110) in_rectangle = 3;
		if (PtX >= 350 && PtX <= 660 && PtY >= canvas.height / 2 + 110 && PtY < canvas.height / 2 + 150) in_rectangle = 4;
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		ctx.font = '26px Tahoma';
		ctx.fillStyle = "#000000";
		ctx.fillText(start_game1, 30, canvas.height / 2 - 60);
		ctx.fillText(start_game2, 190, canvas.height / 2 - 20);
		if (in_rectangle == 1) ctx.fillStyle = "cyan";
		ctx.fillText(start_game3, 400, canvas.height / 2 + 20);
		ctx.fillStyle = "#000000";
		if (in_rectangle == 2) ctx.fillStyle = "cyan";
		ctx.fillText(start_game4, 345, canvas.height / 2 + 60);
		ctx.fillStyle = "#000000";
		if (in_rectangle == 3) ctx.fillStyle = "cyan";
		ctx.fillText(start_game5, 410, canvas.height / 2 + 100);
		ctx.fillStyle = "#000000";
		if (in_rectangle == 4) ctx.fillStyle = "cyan";
		ctx.fillText(start_game6, 350, canvas.height / 2 + 140);
	}
	if (start >= 1) {
		if (start == 1) {
			LOAD_PICTURE();
			SET_VARIABLES();
			SET_ARRAY();
			start = 2;
		}
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		
		// Рисуем куски картинки
		for (i = 0; i < MAX; i++) {
			for (j = 0; j < MAX; j++) {
				if (array[i][j] == empty_cell) continue;
				X = Math.trunc((array[i][j] - 1) / MAX);
				Y = (array[i][j] - 1) % MAX;
				ctx.drawImage(img, X * STEP, Y * STEP, STEP, STEP, i * STEP, j * STEP, STEP, STEP);
			}
		}
		
		// Разлиновываем поле
		ctx.strokeStyle = "#ffffff";
		ctx.lineWidth = 3;
		for (i = 0; i <= MAX; i++) {	
			ctx.beginPath();			
			ctx.moveTo(i * STEP, 0);
			ctx.lineTo(i * STEP, MAX * STEP);
			ctx.stroke();
			ctx.beginPath();
			ctx.moveTo(0, i * STEP);
			ctx.lineTo(MAX * STEP, i * STEP);
			ctx.stroke();
		}
		
		if (win == 0) {			
			// Рисуем квадратик пользовательского ввода
			if (show_picture == 0) {
				ctx.strokeStyle = 'magenta';
				ctx.lineWidth = 3;
				ctx.strokeRect(PtX * STEP, PtY * STEP, STEP, STEP);
			}
			// Покажем собранную картинку, если пользователь нажал пробел
			if (show_picture == 1) {
				ctx.fillStyle = "#ff0000";
				ctx.fillRect(297, 297, 406, 406);
				ctx.drawImage(img, 0, 0, 1000, 1000, 300, 300, 400, 400);
			}
		}
				
		// Картинка собрана
		if (win == 1) {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			ctx.drawImage(img, 0, 0, 1000, 1000);
		}
		
		// Пишем надписи
		ctx.font = '26px Tahoma';
		ctx.fillStyle = "#000000";
		ctx.fillText(Stats1, 20, canvas.height - 110);
		if (time_left >= 100000) ctx.fillText(Math.trunc(time_left / 100), 400, canvas.height - 110);
		if (time_left < 100000 && time_left >= 10000) ctx.fillText('0' + Math.trunc(time_left / 100), 400, canvas.height - 110);
		if (time_left < 10000 && time_left >= 1000) ctx.fillText('00' + Math.trunc(time_left / 100), 400, canvas.height - 110);
		if (time_left < 1000) ctx.fillText('000' + Math.trunc(time_left / 100), 400, canvas.height - 110);
		ctx.font = '20px Tahoma';
		if (win == 0) ctx.fillStyle = "#000000";
		if (win == 1) ctx.fillStyle = "#00ff00";
		if (win == -1) ctx.fillStyle = "#ff0000";
		if (win == 0) ctx.fillText(Stats2r, 20, canvas.height - 85);
		if (win == 0) ctx.fillText(Stats3r, 20, canvas.height - 60);
		if (win == 0) ctx.fillText(Stats2e, 20, canvas.height - 35);
		if (win == 0) ctx.fillText(Stats3e, 20, canvas.height - 10);
		if (win == 1) ctx.fillText(Stats4r, 20, canvas.height - 85);
		if (win == 1) ctx.fillText(Stats4e, 20, canvas.height - 60);
		if (win == -1) ctx.fillText(Stats5r, 20, canvas.height - 85);
		if (win == -1) ctx.fillText(Stats5e, 20, canvas.height - 60);
	}
}

// Обработчик нажатия левой кнопки мыши	
canvas.addEventListener('click', function(event) {
	if (start == 2 && show_picture == 0 && win == 0) {

		// вначале обработаем углы
		if (PtX == 0 && PtY == 0) {
			if (array[PtX + 1][PtY] == empty_cell) {
				array[PtX + 1][PtY] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX][PtY + 1] == empty_cell) {
				array[PtX][PtY + 1] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
		}
		if (PtX == MAX - 1 && PtY == 0) {
			if (array[PtX - 1][PtY] == empty_cell) {
				array[PtX - 1][PtY] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX][PtY + 1] == empty_cell) {
				array[PtX][PtY + 1] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
		}
		if (PtX == 0 && PtY == MAX - 1) {
			if (array[PtX + 1][PtY] == empty_cell) {
				array[PtX + 1][PtY] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX][PtY - 1] == empty_cell) {
				array[PtX][PtY - 1] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
		}
		if (PtX == MAX - 1 && PtY == MAX - 1) {
			if (array[PtX - 1][PtY] == empty_cell) {
				array[PtX - 1][PtY] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX][PtY - 1] == empty_cell) {
				array[PtX][PtY - 1] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
		}
		
		// теперь торцы
		if (PtX == 0 && PtY > 0 && PtY < MAX - 1) {
			if (array[PtX + 1][PtY] == empty_cell) {
				array[PtX + 1][PtY] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX][PtY + 1] == empty_cell) {
				array[PtX][PtY + 1] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX][PtY - 1] == empty_cell) {
				array[PtX][PtY - 1] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
		}
		if (PtX == MAX - 1 && PtY > 0 && PtY < MAX - 1) {
			if (array[PtX - 1][PtY] == empty_cell) {
				array[PtX - 1][PtY] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX][PtY + 1] == empty_cell) {
				array[PtX][PtY + 1] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX][PtY - 1] == empty_cell) {
				array[PtX][PtY - 1] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
		}
		if (PtX > 0 && PtX < MAX - 1 && PtY == 0) {
			if (array[PtX + 1][PtY] == empty_cell) {
				array[PtX + 1][PtY] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX - 1][PtY] == empty_cell) {
				array[PtX - 1][PtY] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX][PtY + 1] == empty_cell) {
				array[PtX][PtY + 1] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
		}
		if (PtX > 0 && PtX < MAX - 1 && PtY == MAX - 1) {
			if (array[PtX + 1][PtY] == empty_cell) {
				array[PtX + 1][PtY] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX - 1][PtY] == empty_cell) {
				array[PtX - 1][PtY] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX][PtY - 1] == empty_cell) {
				array[PtX][PtY - 1] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
		}
		
		// а теперь все остальные комбинации
		if (PtX > 0 && PtX < MAX - 1 && PtY > 0 && PtY < MAX - 1) {
			if (array[PtX + 1][PtY] == empty_cell) {
				array[PtX + 1][PtY] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX - 1][PtY] == empty_cell) {
				array[PtX - 1][PtY] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX][PtY + 1] == empty_cell) {
				array[PtX][PtY + 1] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
			if (array[PtX][PtY - 1] == empty_cell) {
				array[PtX][PtY - 1] = array[PtX][PtY];
				array[PtX][PtY] = empty_cell;
			}
		}
		if (CHECK_WIN_CONDITIONS() == 1) {
			win = 1;
		}
	}
	if (start == 0 && in_rectangle != 0) {
		if (in_rectangle == 1) MAX = 5;
		if (in_rectangle == 2) MAX = 7;
		if (in_rectangle == 3) MAX = 10;
		if (in_rectangle == 4) MAX = 14;
		start = 1;
	}
})

// Обработчик движения курсора мыши по холсту
canvas.addEventListener('mousemove', function(event) {
	const rect = canvas.getBoundingClientRect();
	const x = event.clientX - rect.left;
	const y = event.clientY - rect.top;
	if (start == 0) {
		PtX = x;
		PtY = y;
	}
	if (start == 2) {
		PtX = Math.trunc(x / STEP);
		PtY = Math.trunc(y / STEP);
		if (PtX > MAX - 1) PtX = MAX - 1;
		if (PtY > MAX - 1) PtY = MAX - 1;
	}	
})

// Обработчик нажатия клавиши
document.addEventListener('keydown', (event) => {
	if (event.key === ' ') {
		//let	finish = 0;
		//if (show_picture == 0) {
		//	show_picture = 1;
		//	finish = 1;
		//}
		//if (show_picture == 1 && finish == 0) show_picture = 0;
		
		// Пример использования конструкции switch / case
		switch (show_picture) {
			case 0:
				show_picture = 1;
				break;
			case 1:
				show_picture = 0;
				break;
			//default:
			//	break;
		}
	}
	if (event.key === 'Escape') {
		start = 0;
	}
});

// Вызываем функцию отрисовки холста и зацикливаем ее с интервалом 10 мс
setInterval(() => DRAW_SCREEN(), 10)