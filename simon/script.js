const buttonMap = {};
const colors = ["green", "blue", "yellow", "red"];
const STATE = Object.freeze({
	GAME_OVER: "GAME_OVER",
	LISTENING: "LISTENING",
	DISPLAYING: "DISPLAYING",
});

class Button {
	#element;

	#click = () => {
		game.listen(this.#element.id);
	};
	blink = () => {
		this.#element.style.filter = "brightness(2)";
		this.#element.style.boxShadow = `0 0 15px ${this.#element.id}`;
		setTimeout(() => {
			this.#element.style.filter = "brightness(1)";
			this.#element.style.boxShadow = "0 0 0";
		}, 300);
	};
	constructor(element) {
		this.#element = element;
		this.#element.addEventListener("click", this.#click);
	}
}

class Game {
	#sequence = [];
	#currentIndex = 0;
	#blinkDelay = 700;
	#state = STATE.DISPLAYING;

	constructor() {
		setTimeout(() => {
			this.addSequence();
			this.playSequence();
		}, 1000);
	}

	addSequence() {
		this.#sequence.push(colors[Math.floor(Math.random() * 4)]);
		console.log("Current sequence:", this.#sequence);
	}
	playSequence() {
		this.#state = STATE.DISPLAYING;

		setTimeout(() => {
			this.#state = STATE.LISTENING;
		}, this.#sequence.length * this.#blinkDelay);

		for (let i = 0; i < this.#sequence.length; i++) {
			const color = this.#sequence[i];
			const button = buttonMap[color];
			if (button) {
				setTimeout(() => {
					button.blink();
				}, i * this.#blinkDelay);
			}
		}
	}

	listen(id) {
		if (this.#state === STATE.DISPLAYING || this.#state === STATE.GAME_OVER) {
			return;
		}
		buttonMap[id].blink();

		if (id === this.#sequence[this.#currentIndex]) {
			console.log("correcto");
			this.#currentIndex++;

			if (this.#currentIndex === this.#sequence.length) {
				this.#state = STATE.DISPLAYING;

				setTimeout(() => {
					this.addSequence();
					this.playSequence();
					this.#currentIndex = 0;
				}, 1000);
			}
		} else {
			this.fail();
		}
	}

	fail() {
		alert(`You lose, score: ${this.#sequence.length}`);
		this.#state = STATE.GAME_OVER;
		setTimeout(() => {
			game = new Game();
		}, 1000);
	}
}

const green = new Button(document.getElementById("green"));
const blue = new Button(document.getElementById("blue"));
const yellow = new Button(document.getElementById("yellow"));
const red = new Button(document.getElementById("red"));

buttonMap.green = green;
buttonMap.blue = blue;
buttonMap.yellow = yellow;
buttonMap.red = red;

let game = new Game();
