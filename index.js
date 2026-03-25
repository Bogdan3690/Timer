const text = document.querySelector(".text");
const btn = document.querySelector(".btn");
const input = document.querySelector(".input");
console.log(text);

btn.addEventListener("click", onClick);

function onClick() {
  let value = input.value;
  console.log(value);
  if (!value) {
    iziToast.warning({
      title: "Oops",
      message: "Enter amount of seconds",
      color: "red",
      position: "topRight",
    })
    return
  }
  createMarkup(value);
  const timerId = setInterval(() => {
    value -= 1;
    if (value <= 0) {
      iziToast.success({
        title: "Yes",
        message: "Timer are done",
        color: "green",
        position: "bottomLeft",
      });
      clearInterval(timerId);
    }
    createMarkup(value);
    console.log(value);
  }, 1000);
}

function createMarkup(value) {
  const time = getTimeFromSeconds(value);
  const timeString = `${time.hours}:${time.minutes}:${time.secs}`;
  text.textContent = timeString;
}

function getTimeFromSeconds(startSeconds) {
  const SECONDS_IN_MINUTE = 60;
  const SECONDS_IN_HOUR = 60 * SECONDS_IN_MINUTE; // 3600
  const SECONDS_IN_DAY = 24 * SECONDS_IN_HOUR; // 86400

  const totalSeconds = Math.floor(startSeconds);

  const days = Math.floor(totalSeconds / SECONDS_IN_DAY);
  const remSeconds = totalSeconds % SECONDS_IN_DAY;

  const hours = pad(Math.floor(remSeconds / SECONDS_IN_HOUR));
  const minutes = pad(
    Math.floor((remSeconds % SECONDS_IN_HOUR) / SECONDS_IN_MINUTE),
  );
  const secs = pad(remSeconds % SECONDS_IN_MINUTE);

  return { days, hours, minutes, secs };
}

function pad(value) {
  return String(value).padStart(2, "0");
}
