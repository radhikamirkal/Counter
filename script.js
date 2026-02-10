let count = 0;

    const countEl = document.getElementById("count");
    const errorEl = document.getElementById("error");
    const clearBtn = document.getElementById("clear");

    document.getElementById("increment").addEventListener("click", () => {
      count++;
      countEl.textContent = count;
      errorEl.style.display = "none";
      clear.style.display = "inline-block";
    });

    document.getElementById("decrement").addEventListener("click", () => {
      if (count === 0) {
        errorEl.style.display = "block";
      } else {
        count--;
        countEl.textContent = count;
        errorEl.style.display = "none";
      }

      if (count === 0) {
        clear.style.display = "none";
      }
    });

    clear.addEventListener("click", () => {
      count = 0;
      countEl.textContent = count;
      clear.style.display = "none";
      errorEl.style.display = "none";
    });