
const addColorData = {
  paintCode: "lc9x",
  paintColor: "белый",
  paintType: "Трехслойка", // или "Обычная", "Металик"

  paintBrand: "standox",
  carBrand: "audi",
  seller: "juan carlos",

  layer1Quantity: "400",
  layer1Price: "48",

  layer2Quantity: "400", // если не трикоут → ""
  layer2Price: "48",

  paintNote: "легла нормально, немного жидкая",

  date: 1775000000000 // обычно добавляется кодом
};

const searchColorData = {
  searchColorCode: "lc9x"
};

const adjustmentDataSimple = {
  adjustmentColorCode: "lc9x",

  adjustmentSolventAmount: "100",
  adjustmentPaintRemaining: "150",
  adjustmentShelf: "b4",

  adjustmentPaintRemainingOk: false, // не трикоут

  adjustmentLayer2Solvent: "50",
  adjustmentLayer2Remaining: "100"
};

function calculatePaintData (addData, adjustData) {
  // Слой один
  const paint1Quant = +addData.layer1Quantity;
  const paint1Price = +addData.layer1Price;
  const solv1 = + adjustData.adjustmentSolventAmount;
  const paint1Remain = +adjustData.adjustmentPaintRemaining;

  // Слой два
  const paint2Quant = +addData.layer2Quantity || 0;
  const paint2Price = +addData.layer2Price || 0;
  const solv2 = + adjustData.adjustmentLayer2Solvent || 0;
  const paint2Remain = +adjustData.adjustmentLayer2Remaining || 0;

  const getRealQuant = (paintRemain, solv, paintQuant) => {
    if (!paintQuant) return 0;

    return Math.floor(paintRemain - (paintRemain * (solv / paintQuant)));
  }

  const real1Quant = getRealQuant(paint1Remain, solv1, paint1Quant);
  const real2Quant = getRealQuant(paint2Remain, solv2, paint2Quant);

  const real1Price = real1Quant ? Math.floor(real1Quant * (paint1Price / paint1Quant)) : 0;
  const real2Price = real2Quant ? Math.floor(real2Quant * (paint2Price / paint2Quant)) : 0;

  return {
    label1: {
      quant: real1Quant,
      price: real1Price,
    },
    label2: {
      quant: real2Quant,
      price: real2Price,
    },
    total: {
      quant: real1Quant + real2Quant,
      price: real1Price + real2Price,
    },
  }
}

// ================================================
// Обработка отображения и скрытия форм по нажатию кнопок
body.addEventListener('click', event => {
  const target = event.target;
// --------------------------------------------------------------------
  function headerBtnsFormsControl (wrapper) {
    removeClassHidden(wrapper);
    const primerInput = wrapper.querySelector('input');
    if (primerInput) primerInput.focus();
  }

  if (target.classList.contains('input-painter-adjustment-ok')) {
    inputsLayer2Adjustment.forEach(input => {
      if (input.disabled) input.removeAttribute('disabled');
      else input.setAttribute('disabled', true);
    });
  }

  if (target.closest('.header__btn--add')) headerBtnsFormsControl(formsWrapperAddColor);
  if (target.closest('.header__btn--search')) headerBtnsFormsControl(formsWrapperSearchColor);
  if (target.closest('.header__btn--adjust')) headerBtnsFormsControl(formsWrapperPainterAdjustment);
// ---------------------------------------------------------------------
  if (target.classList.contains('forms__wrapper') || target.closest('.close')) {
    const wrapper = target.closest('.forms__wrapper');
    addClassHidden(wrapper);

    const form = wrapper.querySelector('form');
    if (form.classList.contains('forms__form--add-color')) {
      resetAddFormUI();
    }
    form.reset();
  }

  if (target.classList.contains('close-list-btn')) {
    clearTextContent(infoPaintCodeContainer);
  }

  if (target.classList.contains('btn-del-code')) {
  paintDel(event);
  }
});

// =================================================

inputsRadio.forEach(inp => {
  inp.addEventListener('change', () => {
    const res = inp.value === 'Трехслойка' && inp.checked;

    toggleRequire(res, labelLayerTwo, labelLayerTwoPrice);
  });
});
// & Good coment
// ! Good coment
// ? Good coment
// * Good coment
// ^ Good coment
// ~ Good coment
// todo Good coment

// =================================================
// Обрабатываем форму добавления краски
formsAddColorForm.addEventListener('submit', event => {
  event.preventDefault();

  // Получаем данные формы
  const data = getDataForm(formsAddColorForm);
  // Убираем пробелы и переводим в нижний регистр
  const normalizeData = getNormalizeData(data);
  const colorCode = normalizeData.paintCode;

  if (normalizeData.layer1Quantity < 0 || normalizeData.layer1Price < 0) {
    alert('Значение полей не может быть отрицательным');
    return;
  }

  addData(baseColors, normalizeData.paintColor);
  addData(carBrands, normalizeData.carBrand);
  addData(paintBrands, normalizeData.paintBrand);

  // Добавляем время добавления краски в объект
  // ! В перспективе довести до ума мысли с датой
  normalizeData.date = Date.now();

  // Проверяем память, добавляем новый объект
  let storData = getStorData('paints');

  let shouldAdd = true;

  if (storData[colorCode]) {
    shouldAdd = confirm(`Код ${colorCode} уже существует, хотите добавить еще`);
  }

  if (shouldAdd) {
    storData = addStorageData(normalizeData, storData, 'paintCode');
    setStorData('paints', storData);

    // Создаем таблицу на основе данных
    const tr = createTableRow(normalizeData.paintCode,normalizeData, num);
    table.append(tr);
  }

  // Очищаем форму и сбрасываем настройки
  closeForm(formsAddColorForm, formsWrapperAddColor);

  // ! Не допускать минусовые значения
  // ! Не может быть 0
});

// ===================================================
// Обрабатываем форму поиска краски
formsSearchColorForm.addEventListener('submit', event => {
  event.preventDefault();

  // Очищаем контейнер под вывод кода и заголовок.
  clearTextContent(infoPaintCodeContainer);
  const infoPaintCodeTitle = document.createElement('h2');
  const clearBtn = createBtns([{
    type: 'button',
    className: ['close-list-btn'],
    text: 'X'},
  ]);

  // Получаем данные с хранилища
  const storData = getStorData('paints');
  // Получаем данные с формы и нормализуем
  const data = getDataForm(formsSearchColorForm);
  const normalizeData = getNormalizeData(data);

  // Берем введенный код краски
  const colorCode = normalizeData.searchColorCode;
  
  // Массив с объектами цветов
  const colorCodeArrObjects = storData[colorCode];

  if (!colorCodeArrObjects) {
    infoPaintCodeTitle.textContent = `Код - ${colorCode.toUpperCase()} : не найден`;
    infoPaintCodeContainer.append(infoPaintCodeTitle);
  }
  else {
    // Создаем массив Списков на основе данных
    const infoPaintCodeList = renderListInfoCode(colorCodeArrObjects, paintFieldsMap);

    // Количество цветов в базе
    let amountCode = colorCodeArrObjects.length;

    infoPaintCodeTitle.textContent = `Код - ${colorCode.toUpperCase()} : найдено ${amountCode} вариантов`;

    // blockInfoList.append(...infoPaintCodeList);
    infoPaintCodeContainer.append(infoPaintCodeTitle, ...infoPaintCodeList, ...clearBtn);
  }

  closeForm(formsSearchColorForm, formsWrapperSearchColor);
});

console.log(storDataGlob);

// Обрабатываем форму коректировки маляром
formsPainterAdjustmentForm.addEventListener('submit', (event => {
  event.preventDefault();

  const wrapper = formsPainterAdjustmentForm.closest('.forms__wrapper');

  // Получаем данные с хранилища
  const storData = getStorData('paints');
    // Получаем данные с формы и нормализируем
  const data = getDataForm(formsPainterAdjustmentForm);
  const normalizeData = getNormalizeData(data);

  if (normalizeData.adjustmentLayer2Remaining < 0 ||
    normalizeData.adjustmentLayer2Solvent < 0 ||
    normalizeData.adjustmentPaintRemaining < 0 ||
    normalizeData.adjustmentSolventAmount < 0) {
    alert('Значение полей не может быть отрицательным');
    return;
  }

  // Берем введенный код краски с формы
  const colorCode = normalizeData.adjustmentColorCode;
  // Получаем массив объектов с данными кода если он есть.
  const colorCodeArrObjects = storData[colorCode];
  const lastIndex = colorCodeArrObjects.length - 1;
  const paintObject = colorCodeArrObjects[lastIndex];
  const {adjustmentColorCode, ...rest} = normalizeData;
  
  if (!colorCodeArrObjects) {
    closeForm(formsPainterAdjustmentForm, wrapper);
    alert(`Код ${colorCode} не найден`);
    return;
  }

  paintObject.calculate = calculatePaintData(paintObject, rest);
  paintObject.adjustments = rest;
  setStorData('paints', storData);
  console.log(paintObject)

  closeForm(formsPainterAdjustmentForm, wrapper);
}));

// ================== Доработки =============
// Добавить второй слой в настройки по растворителю. (если код есть и это трехслойка, эти поля добавляются автоматически, без действий пользователя);

// Данные на перспективу:

// 1. Процент добавленного растворителя, в какую краску растворителя добавляется больше? От чего зависит? От цвета? Производителя? От продавца, который добавляет растворитель для веса?

// ? Мы можем добавлять поля формы со значениями не видимыми пользователю для работы, подумать может будет где полезно.

// При добавлении кода, проверять есть ли код в базе чтоб не задваивать
// ! Думаю что уже готово, данные переделаны под несколько вариантов добавления. 
// * Осталось только предупреждать для понимания

// Коректировка кода выдает данные:

// В будующем следующие дополнения, версия 2.0:
// 5. Добавить укрывистость краски
// 6. Добавить настройки пистолета (давление воздуха, подача краски)

// Защита от случайного удаления, спрашивать удалить ли? Вдруг случайно нажал.

// Массив поставщиков (Будет заполняться по мере добавления красок и смены людей)

// При удалении краски закрывать и очищать список если открыт..
// Нумерация таблицы не пересчитывается