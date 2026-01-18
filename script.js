var printVal = function (val) {
  var setVal = document.getElementById("inputBox");
  setVal.value += val;
};
var resetVal = function () {
  var clearVal = document.getElementById("inputBox");
  clearVal.value = "";
};
var removeLast = function () {
  var remove = document.getElementById("inputBox");
  remove.value = remove.value.slice(0, remove.value.length - 1);
};
var calculate = function () {
  var inputField = document.getElementById("inputBox");
  inputField.value = eval(inputField.value);
};
