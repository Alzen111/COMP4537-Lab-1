// ChatGPT was used to help code this file
import { HOW_MANY_BUTTONS, LOSE_MESSAGE, WIN_MESSAGE, VALID_INPUT, NAN_ERROR } from '../lang/messages/en/user.js';

class Button {
    constructor() {
        this.validator = new Validator()
        this.message = new Message();
        this.buttons = [];
        this.order = [];
        this.current = 0;
        this.waiting = false;
    }

    createButton() {
        const num = document.querySelector('input[name="num"]').value.trim();
        if (this.validator.isValid(num)) {
            document.querySelector("form").style.display = "none";


            const gameArea = document.getElementById("game");
            gameArea.innerHTML = "";
            this.order = [];
            this.current = 0;

            const colors = ["gold", "red", "green", "yellow", "purple", "orange", "pink"];
            const buttonWidth = 160;
            const totalWidth = num * buttonWidth;
            const startX = (window.innerWidth - totalWidth) / 2;

            for (let i = 0; i < num; i++) {
                const button = document.createElement("button");
                button.textContent = i + 1;
                button.buttonNumber = i + 1;
                button.className = "buttonGame";
                const randomIndex = Math.floor(Math.random() * colors.length);
                button.style.backgroundColor = colors[randomIndex];
                colors.splice(randomIndex, 1);
                button.style.left = `${startX + i * buttonWidth + i}px`;
                button.style.top = "100px";

                gameArea.appendChild(button);
                this.buttons.push(button);
                this.order.push(button);
            }
        }

        this.waiting = true;
        setTimeout(() => {
            this.scramble();
            this.guess();
        }, num * 1000);

    }

    scramble() {
        this.buttons.forEach((button) => {
            const rect = button.getBoundingClientRect();
            const maxWidth = window.innerWidth - rect.width;
            const maxHeight = window.innerHeight - rect.height;
            const posWidth = Math.floor(Math.random() * maxWidth);
            const posHeight = Math.floor(Math.random() * maxHeight);
            button.style.left = `${posWidth}px`;
            button.style.top = `${posHeight}px`;
        });
    }

    guess() {
        this.waiting = false;
        this.buttons.forEach((btn) => {
            btn.textContent = "";
            btn.onclick = () => {
                this.click(btn);
            };
        });
    }

    click(button) {
        if (this.waiting) return;

        const expectedNumber = this.current + 1;

        if (button.buttonNumber === expectedNumber) {
            button.textContent = expectedNumber;
            this.current++;

            if (this.current === this.order.length) {
                this.message.displayWinMessage();
            }
        } else {
            this.message.displayLoseMessage();
            this.order.forEach((btn, i) => {
                btn.textContent = btn.buttonNumber;
            });
            this.disableButtons();
        }
    }

    disableButtons() {
        this.buttons.forEach((btn) => {
            const clone = btn.cloneNode(true);
            btn.replaceWith(clone);
        });
    }
}

class Game {
    constructor() {
        this.message = new Message();
        this.button = new Button();
    }
    start() {
        this.button.createButton();
    }

    stop() {
        this.message.displayHowManyButtons();
        document.getElementById("go").addEventListener("click", (e) => {
            e.preventDefault();
            this.start();
        });
    }
}
class Message {
    displayHowManyButtons() {
        document.getElementById("question").innerText = HOW_MANY_BUTTONS;
    }

    displayWinMessage() {
        alert(WIN_MESSAGE);
    }

    displayLoseMessage() {
        alert(LOSE_MESSAGE);
    }
    displayValidInputError() {
        alert(VALID_INPUT);
    }
    displayNANError() {
        alert(NAN_ERROR);
    }

}


class Validator {
    constructor() {
        this.error = new Message();
    }

    isValid(num) {
        num = Number(num);
        if (isNaN(num)) {
            this.error.displayNANError();
            return false;
        } else if (num < 3 || num > 7) {
            this.error.displayValidInputError();
            return false;
        } else {
            return true;
        }
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const game = new Game();
    game.stop();
});