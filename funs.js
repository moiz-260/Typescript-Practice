"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.multiply = exports.subtract = void 0;
exports.add = add;
function add(a, b) {
    return a + b;
}
var subtract = function (a, b) {
    return a - b;
};
exports.subtract = subtract;
var multiply = function (a, b, c) {
    if (c === void 0) { c = 1; }
    return a * b * c;
};
exports.multiply = multiply;
