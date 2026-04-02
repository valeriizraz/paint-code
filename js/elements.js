const body = document.querySelector('body');

// ================================================
// Хедер кнопки
const headerBtnAdd = document.querySelector('.header__btn--add');
const headerBtnSearch = document.querySelector('.header__btn--search');
const headerBtnAdjust = document.querySelector('.header__btn--adjust');

// Секция вывода данных о выбраной краске
const infoPaintCodeContainer = document.querySelector('.info-paint-code .container');
// const blockInfoList = document.querySelector('.block-list');

// ================================================
// Секция вывода таблицы
const colorsContainer = document.querySelector('.colors .container');

// ================================================
// Обертки скрытых форм
const formsWrapperAddColor = document.querySelector('.forms__wrapper--add-color');
const formsWrapperSearchColor = document.querySelector('.forms__wrapper--search-color');
const formsWrapperPainterAdjustment = document.querySelector('.forms__wrapper--painter-adjustment');

// ================================================
// Форма добавления краски и ее компоненты
const formsAddColorForm = document.querySelector('.forms__form--add-color');

// Элементы формы datalist
const formsAddColorFormDatalistColors = document.querySelector('.forms__form-datalist-colors');
const formsAddColorFormDatalistPaintBrands = document.querySelector('.forms__form-datalist-paint-brand');
const formsAddColorFormDatalistCarBrands = document.querySelector('.forms__form-datalist-car-brand');

const inputsRadio = document.querySelectorAll('.forms__add-color-form-input-radio');
const labelLayerTwo = document.querySelector('.forms__add-color-form-label-layer-two');
const labelLayerTwoPrice = document.querySelector('.forms__add-color-form-label-layer-two-price');

// ================================================
// Форма поиска краски
const formsSearchColorForm = document.querySelector('.forms__form--search-color');

// ================================================
// Форма ввода информации маляром
const formsPainterAdjustmentForm = document.querySelector('.forms__form--painter-adjustment');
const labelLayerTwoAdjustment = document.querySelector('.forms__add-color-form-label-layer-two');
const labelLayerTwoPriceAdjustment = document.querySelector('.forms__add-color-form-label-layer-two-price');
const inputsLayer2Adjustment = document.querySelectorAll('.input-layer2-adjustment');
