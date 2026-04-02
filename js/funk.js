// ================================================
// Вспомогательные функции

function getDataForm (form) {
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  return data;
}

function addClassHidden (element) {
  element.classList.add('hidden');
}

function removeClassHidden (element) {
  element.classList.remove('hidden');
}

function addTextContent (element, text) {
  element.textContent = text;
}

function clearTextContent (element, text) {
  element.textContent = '';
}

function getNormalizeData (data) {
  const normalizeData = Object.entries(data).reduce((acc, [key, value]) => {
    acc[key] = typeof value === 'string' ?
      value.toLowerCase().trim() :
        value;
    return acc;
  }, {});

  return normalizeData;
}

// Если трехслойная краска, выводим дополнительные поля ввода, делаем поля обязательными
function toggleRequire (tog, ...arrLabels) {
  arrLabels.forEach(l => {
    l.classList.toggle('hidden', !tog);
    
    const i = l.querySelector('input');
    if (i) i.required = tog;
  });
}

function getCount () {
  let count = 1;
  return () => {
    return count++;
  }
}

function getUpperCase (element) {
  return element.toUpperCase();
}

function resetAddFormUI() {
  addClassHidden(labelLayerTwo);
  addClassHidden(labelLayerTwoPrice);
}

function paintDel (event) {
    const target = event.target;

    const row = target.closest('tr');
    const cell = row.querySelector('.paint-code-cell');
    const cellText = cell.textContent;
    const norm = cellText.toLowerCase();
    const date = cell.dataset.date;

    if (!confirm(`Удалить код ${norm.toUpperCase()}?`)) return;

    const storData = getStorData('paints');
    storData[norm] = storData[norm].filter(item => item.date !== +date);

    console.log(storData)
    if (storData[norm].length === 0) {
      delete storData[norm];
    }

    setStorData('paints', storData);
    row.remove();
}

function addData (dataArr, data) {
  if (dataArr.find(item => item !== data)) dataArr.push(data);
}

// ================================================
// Рендер функции

function createTable () {
  const table = document.createElement('table');

  const tr = document.createElement('tr');
  tr.innerHTML = `
    <th>№</th>
    <th>Код</th>
    <th>Производитель</th>
    <th>Цвет</th>
    <th>Тип</th>
    <th>Марка авто</th>
    <th>Продавец</th>
    <th>Количество 1</th>
    <th>Количество 2</th>
    <th>Заметка</th>
    <th>Удаление</th>
  `;

  table.append(tr);
  return table;
}

function createBtns (arr) {
  const btns = arr.map(elem => {
    const btn = document.createElement('button');
    btn.type = elem.type;
    btn.textContent = elem.text;
    btn.classList.add(...elem.className);
    return btn;
  });

  return btns;
}

function createTableRow (code, obj, num) {
  const tr = document.createElement('tr');

  const tdPosition = document.createElement('td');
  addTextContent(tdPosition, num());

  const tdPaintCode = document.createElement('td');
  addTextContent(tdPaintCode, getUpperCase(code));
  tdPaintCode.classList.add('paint-code-cell');
  tdPaintCode.dataset.date = obj.date;

  const tdPaintBrand = document.createElement('td');
  addTextContent(tdPaintBrand, obj.paintBrand);

  const tdPaintColor = document.createElement('td');
  addTextContent(tdPaintColor, obj.paintColor);

  const tdPaintType = document.createElement('td');
  addTextContent(tdPaintType, obj.paintType);

  const tdCarBrand = document.createElement('td');
  addTextContent(tdCarBrand, obj.carBrand);

  const tdSeller = document.createElement('td');
  addTextContent(tdSeller, obj.seller);

  const tdLayerOneQuantity = document.createElement('td');
  addTextContent(tdLayerOneQuantity, `${obj.layer1Quantity}гр / ${obj.layer1Price} €`);

  const tdLayerTwoQuantity = document.createElement('td');
  addTextContent(tdLayerTwoQuantity, `${obj.layer2Quantity}гр / ${obj.layer2Price} €`);

  const tdNote = document.createElement('td');
  addTextContent(tdNote, obj.paintNote);

  const tdBtns = document.createElement('td');
  tdBtns.append(...createBtns([
    {
      type: 'button',
      className: ['btn', 'btn-del-code'],
      text: 'Удалить',
    },
    // ! Версия 2.0 добавить кнопку изменить
    // {
    //   type: 'button',
    //   className: 'btn',
    //   text: 'Изменить',
    // },
  ]));

  tr.append(
    tdPosition,
    tdPaintCode,
    tdPaintBrand,
    tdPaintColor,
    tdPaintType,
    tdCarBrand,
    tdSeller,
    tdLayerOneQuantity,
    tdLayerTwoQuantity,
    tdNote,
    tdBtns
  );

  return tr;
}

function createDatalistOptions (datalist, dataOptions) {
  datalist.innerHTML = '';

  dataOptions.forEach(opt => {
    const option = document.createElement('option');
    option.value = opt;
    datalist.append(option);
  });
}
// ! цвет, тип, машина.
// ! Остаток 1, цена, 
// ! остаток 2, Цена,
// ! Общая сумма в этой краске
function renderListInfoCode (arrObjects, objNames) {
  console.log(arrObjects, objNames);
  if (!Array.isArray(arrObjects)) return [];

    const ul = document.createElement('ul');
    ul.classList.add('info-paint-code__list', 'list');

    return arrObjects.map(obj => {
      if (obj.adjustments) {
        const liColor = document.createElement('li');
        liColor.innerHTML = `Цвет: <b>${obj.paintColor}</b> Тип: <b>${obj.paintType}</b> Авто: <b>${obj.carBrand}</b>`;

        const liLabel1 = document.createElement('li');
        liLabel1.innerHTML = `Остаток: <b>${obj.calculate.label1.quant}<b> Висит: <b>${obj.calculate.label1.price}</b> Евро`;

        const liLabel2 = document.createElement('li');
        liLabel2.innerHTML = `Остаток 2: <b>${obj.calculate.label2.quant}</b> Висит: <b>${obj.calculate.label2.price}</b> Евро`;

        const liTotal = document.createElement('li');
        liTotal.innerHTML = `Остаток: <b>${obj.calculate.total.quant}</b> Висит: <b>${obj.calculate.total.price}</b> Евро`;

        const liShelf = document.createElement('li');
        liShelf.innerHTML = `Ищи на полке: <b>${obj.adjustments.adjustmentShelf}</b>`;

        ul.append(liColor, liLabel1, liLabel2, liTotal, liShelf);
      }
      else {
        for (let [key, value] of Object.entries(obj)) {
          if (value === '' || value == null) continue;
          if (key !== 'date') {
            const label = objNames[key] || key;
            const li = document.createElement('li');
            li.innerHTML = `${label} : <b>${value}</b>`;
            ul.append(li);
          }
        }
      }

    return ul;
  });
}


// ================================================
// Функции localStorage

function getStorData (storName) {
  return (
    localStorage.getItem(storName)) ?
      JSON.parse(localStorage.getItem(storName)) :
        {};
}

function addStorageData (obj, storData, delName) {
  console.log(storData);
  const { [delName]: key, ...rest } = obj;

  if (!key) return storData;
  if (!storData[key]) storData[key] = [rest];
  else storData[key].push(rest);
  console.log(storData);
  return storData;
}

function setStorData (storName, data) {
  localStorage.setItem(storName, JSON.stringify(data));
}

// Функции для форм общие

function closeForm (form, wrapper) {
  form.reset();
  wrapper.classList.add('hidden');
}

// Функции для формы добавления краски
function closeFormAdd (form, wrapper) {
  resetAddFormUI();
  form.reset();
  wrapper.classList.add('hidden');
}