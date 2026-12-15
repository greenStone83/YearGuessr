const rounds = 10;
let guess = "";
let era = "AD";
let r;
let previous;
let high;
let actual;
let points;
let sum = 0;
let count = 0;
let mode = "instruct"; //instruct, guess, scored, result
let errors = [false, false, false, false];
let darkMode = false;

function loadData(str, value) {
  let ob = getItem(str);
  if (ob === null) {
    ob = value;
  }
  return ob;
}

function fillText() {
  if (darkMode) {
    fill(255);
  } else {
    fill(0);
  }
}

function setup() {
  createCanvas(960, 720);
  previous = loadData("previous", []);
  high = loadData("high", 0);
  textAlign(CENTER, CENTER);
  rectMode(CENTER);
  textSize(36);
  reload();
}

function generate() {
  let loop = true;
  while (loop) {
    let dif = true;
    r = floor(random(0, list.length));
    for (let i = 0; i < previous.length; i++) {
      if (r === previous[i]) {
        dif = false;
      }
    }
    if (dif) {
      loop = false;
    }
  }
  previous.push(r);
  if (previous.length > list.length / 2) {
    previous.shift();
  }
  storeItem("previous", previous);
  mode = "guess";
  guess = "";
  count++;
  reload();
}

function comma() {
  if (guess) {
    let guess2 = guess.toString();
    let g = guess2.length;
    if (g > 4) {
      guess2 = guess2.slice(0, g - 3) + "," + guess2.slice(g - 3);
      if (g > 6) {
        guess2 = guess2.slice(0, g - 6) + "," + guess2.slice(g - 6);
      }
    }
    text(guess2 + " " + era, width / 2, 360);
  }
}

function reload() {
  if (darkMode) {
    background(63);
  } else {
    background(191);
  }
  fillText();
  if (mode === "instruct") {
    text ("Type the year that the invention was invented", width / 2, 180, 720);
    text("Press the minus key to change the era between BC and AD", width / 2, 360, 720);
    text("Press enter to submit your answer and move to the next screen", width / 2, 540, 720);
  } else if (mode === "result") {
    if (sum > high) {
      high = sum;
      storeItem("high", high);
    }
    text(`Your final score is ${sum}`, width / 2, 240);
    text(`Your high score is ${high}`, width / 2, 360);
    text("Press enter to play again", width / 2, 480);
  } else {
    let inv = list[r].invention.length;
    if (inv < 150) {
      textSize(36);
    } else if (inv < 200) {
      textSize(30);
    } else if (inv < 300) {
      textSize(24);
    } else {
      textSize(18);
    }
    text(list[r].invention, width / 2, 180, 720);
    textSize(48);
    comma();
    textSize(36);
    if (darkMode) {
      fill(255, 127, 127);
    } else {
      fill(127, 0, 0);
    }

    if (errors[0]) {
      text("There is no year 0", width / 2, 480);
    } else if (errors[1]) {
      text("Year must be before 2023 AD", width / 2, 480);
    } else if (errors[2]) {
      text("Type a year", width / 2, 480);
    } else if (errors[3]) {
      text("Year must be after 10,000,000 BC", width / 2, 480);
    }
    fillText();
    if (mode === "scored") {
      let str = `The correct year is ${actual}, you scored ${points} points`;
      text(str, width / 2, 480);
    }
    text(`Round ${count}/${rounds}, score is ${sum}`, width / 2, 600);
  }
}

function comma2() {
  let BC = false;
  if (actual < 0) {
    actual = -actual;
    BC = true;
  }
  actual = actual.toString();
  let a = actual.length;
  if (a > 4) {
    actual = actual.slice(0, a - 3) + "," + actual.slice(a - 3);
    if (a > 6) {
      actual = actual.slice(0, a - 6) + "," + actual.slice(a - 6);
    }
  }
  if (BC) {
    actual += " BC";
  }
}

function score() {
  const root = 2024;
  actual = list[r].year;
  mode = "scored";

  if (era === "BC") {
    guess = -guess;
  }
  if (guess > actual) {
    points = round((100 * (root - guess)) / (root - actual));
  } else {
    points = round((100 * (root - actual)) / (root - guess));
  }
  if (era === "BC") {
    guess = -guess;
  }
  comma2();
  sum += points;
}

function validKey(typed) {
  for (let i = 1; i < 10; i++) {
    if (typed == i) {
      return true;
    }
  }
  return false;
}

function keyPressed() {
  errors[0] = false;
  errors[1] = false;
  errors[2] = false;
  errors[3] = false;
  if (key === "Shift") {
    darkMode = !darkMode;
  } else if (mode === "guess") {
    if (key == 0) {
      if (guess.length < 7) {
        if (guess.length > 0) {
          guess += 0;
        } else {
          errors[0] = true;
        }
      } else {
        if (era === "AD") {
          errors[1] = true;
        } else {
          errors[3] = true;
        }
      }
    } else if (key === "Backspace") {
      guess = guess.slice(0, guess.length - 1);
    } else if (key === "-") {
      if (era === "AD") {
        era = "BC";
      } else {
        era = "AD";
      }
    } else if (key === "Enter") {
      if (guess) {
        if (guess <= 2022 || era === "BC") {
          score();
        } else {
          errors[1] = true;
        }
      } else {
        errors[2] = true;
      }
    } else if (validKey(key)) {
      if (guess.length < 7) {
        guess += key;
      } else {
        if (era === "AD") {
          errors[1] = true;
        } else {
          errors[3] = true;
        }
      }
    }
  } else if (key === "Enter") {
    if (mode === "instruct") {
      generate();
    } else if (mode === "scored") {
      if (count < rounds) {
        generate();
      } else {
        mode = "result";
      }
    } else if (mode === "result") {
      mode = "guess";
      sum = 0;
      count = 0;
      generate();
    }
  }
  reload();
}