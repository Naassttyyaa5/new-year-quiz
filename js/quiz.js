"use strict";

const questions = [
  {
    id: "mood", title: "Ваше настроение?", visual: true, options: [
      ["Сфинкс в костюме Санты под пледом", [1]],
      ["Мандарин с бокалом", [5]],
      ["Собака в гирлянде", [3]],
      ["Кот с открытым ртом у ёлки", [2]],
      ["Капибара в очках", [4]],
      ["Чёрный кот в костюме снежинки", [3]],
    ],
  },
  {
    id: "food", title: "Ваше любимое блюдо?", visual: true, options: [
      ["Бутерброд с икрой", [5]],
      ["Мандарин", [1]],
      ["Печенье-ёлочка", [2, 3]],
      ["Оливье", [4]],
    ],
  },
  {
    id: "sleep", title: "Во сколько вы ляжете спать?", options: [
      ["В 00:12", [1]],
      ["В 02:00, если никто не предложит чай", [3, 4]],
      ["Когда кто-нибудь скажет «доброе утро»", [2, 5]],
    ],
  },
  {
    id: "photo", title: "Кто вы на общем фото?", options: [
      ["Тот, кто всех собрал", [3, 5]],
      ["Тот, кто моргнул", [1, 2]],
      ["Тот, кто держит тарелку", [4]],
      ["Тот, кто фоткал и не попал в кадр", [3]],
    ],
  },
  {
    id: "leaving", title: "Вы уже час собираетесь домой. Что вас держит?", options: [
      ["Чай уже налили", [1]],
      ["Пакет с едой ещё собирают", [4, 5]],
      ["Кто-то начал историю со слов «это быстро»", [2]],
      ["Я в куртке, но разговор стал интереснее", [3]],
    ],
  },
  {
    id: "morning", title: "Что первым делом сделаете 1 января?", options: [
      ["Открою холодильник", [4]],
      ["Узнаю, который час", [5]],
      ["Посмотрю фотографии и спрошу, когда это было", [2, 3]],
      ["Обратно лягу спать", [1]],
    ],
  },
  {
    id: "wish", title: "Что вы загадываете под куранты?", options: [
      ["Чтобы курьер звонил в дверь, а не мне", [4, 5]],
      ["Чтобы семейные планы не менялись каждую минуту", [3]],
      ["Чтобы планы на выходные иногда отменялись сами", [1]],
      ["Не придумал(а) ещё", [2]],
    ],
  },
  {
    id: "party", title: "Какая ваша роль на этом празднике?", options: [
      ["Распутываю гирлянду, которую сам(а) так сложил(а)", [3]],
      ["Готовлю еду", [4]],
      ["Наблюдаю за всеми и ничего не делаю", [1]],
      ["Фотографируюсь у ёлки", [2, 5]],
    ],
  },
  {
    id: "purchase", title: "Что вы купили себе, пока выбирали подарки?", options: [
      ["Ничего, просто корзина на 18 тысяч", [1, 3]],
      ["Тот самый подарок, теперь ищу человеку другой", [5]],
      ["Подарок себе, остальным ещё выбираю", [2]],
      ["Ничего, но теперь жалко дарить эти подарки", [4]],
    ],
  },
  {
    id: "gifts", title: "Что вы ответите на «давай без подарков в этом году»?", options: [
      ["Давай. И правда приду без подарка", [1]],
      ["Давай. И приду с подарком", [4, 5]],
      ["Поздно. Он уже едет", [2, 3]],
    ],
  },
];

const visualAssets = {
  mood: ["badcat.jpg", "mandarin.jpg", "dogs.jpg", "cattongue.jpg", "catshampo.jpg", "snowcat.jpg"],
  food: ["sandwich.png", "tangerine.png", "cookie.png", "olivier.png"],
};

const roles = {
  1: {
    title: "Директор по отмене планов",
    description: "В новом году вы научитесь слышать в «давайте перенесём» хорошие новости. Освободившийся вечер уже занят. Чем именно – ваше дело.",
    image: "director.png",
    alt: "Козлёнок с розовой маской для сна",
  },
  2: {
    title: "Final Boss прощаний",
    description: "Ваше «ну всё, я пошёл» – начало последнего уровня. Впереди ещё чай, одна история и разговор в прихожей, ради которого стоило остаться.",
    image: "boss.png",
    alt: "Козлёнок с пиксельной короной",
  },
  3: {
    title: "Гость с обязанностями",
    description: "«Расслабьтесь, вы в гостях», – скажут вам. Через десять минут вы уже на стуле с гирляндой, а снизу спрашивают, умеете ли вы настроить колонку.",
    image: "guest.png",
    alt: "Козлёнок с фотоаппаратом",
  },
  4: {
    title: "Куратор второго ужина",
    description: "В новом году всё хорошее у вас будет с добавкой. Вы умеете растянуть удачный момент ровно настолько, чтобы он стал любимым воспоминанием.",
    image: "dinner.png",
    alt: "Козлёнок в зелёном фартуке",
  },
  5: {
    title: "Тайный Санта для себя",
    description: "В новом году вы будете устраивать маленькие сюрпризы даже без повода. В списке получателей есть один человек, чей вкус вы знаете безупречно. И это вы.",
    image: "santa.png",
    alt: "Козлёнок в шапке Санты",
  },
  secret: {
    title: "Секретный персонаж",
    description: "В новом году у вас будет своя сюжетная ветка. По слухам, одна случайная встреча с вами открывает целую ветку событий.",
    image: "secret.png",
    alt: "Козлёнок в тёмных очках",
  },
};

const roleLines = {
  1: ["Директор", "по отмене планов"],
  2: ["Final Boss", "прощаний"],
  3: ["Гость", "с обязанностями"],
  4: ["Куратор", "второго ужина"],
  5: ["Тайный Санта", "для себя"],
  secret: ["Секретный", "персонаж"],
};

function keepShortWords(text) {
  return text.replace(/(?<![\p{L}])(а|без|в|во|для|до|за|и|из|как|к|ко|ли|на|над|не|ни|но|о|об|от|по|под|при|про|с|со|у|через) (?=\S)/giu, "$1\u00a0");
}

// Переносы из мобильного макета. На десктопе текст остаётся одной фразой.
const mobileQuestionBreaks = {
  leaving: "Что вас держит?",
  purchase: "пока выбирали подарки?",
  gifts: "на «давай без подарков в этом году»?",
};

const mobileAnswerBreaks = {
  sleep: [null, "не предложит чай", "«доброе утро»"],
  photo: [null, null, null, "в кадр"],
  leaving: [null, null, "со слов", "стал интереснее"],
  morning: [null, null, "и спрошу", null],
  wish: ["в дверь", "не менялись", "иногда отменялись", null],
  party: ["которую сам(а)", null, "и ничего", null],
  purchase: ["на 18 тысяч", "ищу человеку другой", "ещё выбираю", "дарить эти подарки"],
  gifts: ["без подарка", null, null],
};

function writeResponsiveText(element, text, nextLine) {
  const breakpoint = nextLine ? text.indexOf(nextLine) : -1;
  if (breakpoint <= 0) {
    element.textContent = keepShortWords(text);
    return;
  }
  const lineBreak = document.createElement("br");
  lineBreak.className = "mobile-line-break";
  element.append(
    keepShortWords(text.slice(0, breakpoint)),
    lineBreak,
    keepShortWords(text.slice(breakpoint)),
  );
}

function updateQuestionError(fieldset, visible) {
  const message = fieldset.querySelector(".question-error");
  message.hidden = !visible;
  for (const input of fieldset.querySelectorAll("input")) {
    if (visible) {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", message.id);
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
  }
}

function validateAnswers(form, event) {
  const unanswered = [...form.querySelectorAll(".question")]
    .filter(fieldset => !fieldset.querySelector("input:checked"));
  if (!unanswered.length) return;

  event.preventDefault();
  for (const fieldset of unanswered) updateQuestionError(fieldset, true);
  const firstQuestion = unanswered[0];
  firstQuestion.querySelector("input").focus({ preventScroll: true });
  firstQuestion.scrollIntoView({ block: "nearest" });
}

function buildQuestions(container) {
  for (const question of questions) {
    const fieldset = document.createElement("fieldset");
    fieldset.className = question.visual ? `question question--${question.id}` : "question";

    const legend = document.createElement("legend");
    writeResponsiveText(legend, question.title, mobileQuestionBreaks[question.id]);
    let selectedInput = null;

    const answers = document.createElement("div");
    answers.className = question.visual ? "answers answers--visual" : "answers";

    question.options.forEach(([label], index) => {
      const answer = document.createElement("label");
      answer.className = question.visual ? `answer answer--visual answer--${question.id}` : "answer answer--text";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = question.id;
      input.value = String(index + 1);
      input.setAttribute("aria-label", label);
      input.addEventListener("click", () => {
        if (input === selectedInput && input.checked) {
          input.checked = false;
          selectedInput = null;
        }
      });
      input.addEventListener("change", () => {
        if (input.checked) {
          selectedInput = input;
          updateQuestionError(fieldset, false);
        }
      });

      const choice = document.createElement("span");
      choice.className = "choice";
      if (question.visual) {
        const art = document.createElement("span");
        art.className = `art ${question.id}-${input.value}`;
        art.setAttribute("aria-hidden", "true");
        art.dataset.asset = visualAssets[question.id][index];
        choice.append(art);
        loadArtwork(art);
      } else {
        const text = document.createElement("span");
        writeResponsiveText(text, label, mobileAnswerBreaks[question.id]?.[index]);
        choice.append(text);
      }

      answer.append(input, choice);
      answers.append(answer);
    });

    const error = document.createElement("p");
    error.className = "question-error";
    error.id = `${question.id}-error`;
    error.textContent = "Выберите один вариант ответа";
    error.hidden = true;

    fieldset.append(legend, answers, error);
    container.append(fieldset);
  }
}

function calculateRole(params) {
  const scores = [0, 0, 0, 0, 0];
  for (const question of questions) {
    const values = params.getAll(question.id);
    const value = Number(values[0]);
    if (values.length !== 1 || !Number.isInteger(value) || String(value) !== values[0]) {
      return null;
    }
    const option = question.options[value - 1];
    if (!option) return null;
    for (const group of option[1]) scores[group - 1]++;
  }

  const ranked = scores.map((score, index) => ({score, id: index + 1}))
    .sort((a, b) => b.score - a.score);
  const [first, second] = ranked;
  return first.score >= 4 && first.score - second.score >= 2 ? first.id : "secret";
}

const questionContainer = document.querySelector("#questions");
if (questionContainer) {
  buildQuestions(questionContainer);
  const form = questionContainer.closest("form");
  form.hidden = false;
  form.reset();
  form.addEventListener("submit", event => validateAnswers(form, event));
}

const result = document.querySelector("#result");
if (result) {
  const roleId = calculateRole(new URLSearchParams(location.search));
  const role = roles[roleId];
  if (role) {
    const heading = document.querySelector("#role-title");
    heading.setAttribute("aria-label", role.title);
    for (const line of roleLines[roleId]) {
      const row = document.createElement("span");
      row.className = "heading-line";
      row.textContent = keepShortWords(line);
      heading.append(row);
    }
    document.querySelector("#role-description").textContent = keepShortWords(role.description);

    const image = document.querySelector("#role-image");
    image.alt = role.alt;
    image.addEventListener("error", () => {
      image.src = `assets/roles/${role.image.replace(/\.png$/, ".webp")}`;
    }, { once: true });
    image.src = `img/${role.image}`;

    result.dataset.ready = "true";
  } else {
    document.querySelector("#result-missing").hidden = false;
    document.querySelector("#result-footer").hidden = false;
  }
}
