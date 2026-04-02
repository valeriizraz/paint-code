const testObj = {
carBrand : "mercedes",
date : 1774210612193,
layer1Price : "100",
layer1Quantity : "200",
layer2Price : "",
layer2Quantity : "",
paintBrand : "standox",
paintCode : "lc9x",
paintColor : "белый",
paintType : "metallic",
seller : "tienda",
}

function constructObj1 (obj, delName) {
  // ! Работает, порядок!
  let newObj = {
    [delName] : [
      Object.assign({}, obj),
    ],
  }

  delete newObj[delName][0][delName];
  return newObj;
}
// constructObj1(testObj, 'paintCode');

function constructObj2 (obj, delName) {
  // ! Работает, порядок!
  const copyObj = {};
  for (let key in obj) {
    if (key !== delName) copyObj[key] = obj[key]
  }

  const newObj = {
    [delName] : [
      copyObj
    ],
  };
  return newObj;
}
// constructObj2(testObj, 'paintCode');

function constructObj3 (obj, delName) {
  // ! Работает, порядок! Да, забыл let..
  let newObj = {
    [delName]: [
      {
        ...obj
      },
    ],
  };

  delete newObj[delName][0][delName];
  return newObj;
}
// constructObj3(testObj, 'paintCode');

function constructObj4 (obj, delName) {
  // ! Работает, порядок!
  let newObj = {};

  for (let key in obj) {
    if (key === delName) {
      newObj[key] = [
        {
          ...obj,
        },
      ]
    }
  }

  delete newObj[delName][0][delName];
  return newObj;
}
// constructObj4(testObj, 'paintCode');