createDatalistOptions(formsAddColorFormDatalistColors, baseColors);
createDatalistOptions(formsAddColorFormDatalistPaintBrands, paintBrands);
createDatalistOptions(formsAddColorFormDatalistCarBrands, carBrands);


// ================================================
// Инициируем счетчик
const num = getCount();

// Заполняем таблицу данными при загрузке программы если данные есть
const storDataGlob = getStorData('paints');
// console.log(storDataGlob);
// ! Добавить проверку на длину массива, и запускать отрисовку таблицы
const table = createTable();

Object.entries(storDataGlob).forEach(([key, items]) => {
  items.forEach(item => {
    const tr = createTableRow(key, item, num);
    table.append(tr);
  });
});

colorsContainer.append(table);
