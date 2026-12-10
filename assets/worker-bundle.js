var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../home/hatch/workspace/life2-v9/js/data-countries.js
var require_data_countries = __commonJS({
  "../home/hatch/workspace/life2-v9/js/data-countries.js"(exports, module) {
    (function(root) {
      const rows = [
        { "id": "cn", "name": "\u4E2D\u56FD", "region": "eastAsia", "incomeGroup": "mid", "birthWeight": 952, "lifeExp": 78, "infantMort": 4, "gdpRank": 0.59, "eduAccess": 0.88, "healthAccess": 0.82, "currency": "\xA5", "iso3": "chn", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 29333, "urbanShare": 0.66, "marryF": 28, "marryM": 29.4, "population": 1406585e3 },
        { "id": "in", "name": "\u5370\u5EA6", "region": "southAsia", "incomeGroup": "mid", "birthWeight": 2339, "lifeExp": 72, "infantMort": 23, "gdpRank": 0.34, "eduAccess": 0.72, "healthAccess": 0.65, "currency": "\u20B9", "iso3": "ind", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 11748, "urbanShare": 0.36, "marryF": 22, "marryM": 24.8, "population": 1463865525 },
        { "id": "ng", "name": "\u5C3C\u65E5\u5229\u4E9A", "region": "africa", "incomeGroup": "low", "birthWeight": 772, "lifeExp": 55, "infantMort": 70, "gdpRank": 0.32, "eduAccess": 0.55, "healthAccess": 0.42, "currency": "\u20A6", "iso3": "nga", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 9532, "urbanShare": 0.64, "marryF": 21.6, "marryM": 28.5, "population": 237527782 },
        { "id": "pk", "name": "\u5DF4\u57FA\u65AF\u5766", "region": "southAsia", "incomeGroup": "mid", "birthWeight": 700, "lifeExp": 68, "infantMort": 48, "gdpRank": 0.26, "eduAccess": 0.55, "healthAccess": 0.53, "currency": "\u20A8", "iso3": "pak", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 6573, "urbanShare": 0.4, "marryF": 22.7, "marryM": 26.4, "population": 255219554 },
        { "id": "id", "name": "\u5370\u5EA6\u5C3C\u897F\u4E9A", "region": "southEastAsia", "incomeGroup": "mid", "birthWeight": 450, "lifeExp": 71, "infantMort": 15, "gdpRank": 0.45, "eduAccess": 0.8, "healthAccess": 0.7, "currency": "Rp", "iso3": "idn", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 17660, "urbanShare": 0.59, "marryF": 22.3, "marryM": 25.7, "population": 285721236 },
        { "id": "us", "name": "\u7F8E\u56FD", "region": "americas", "incomeGroup": "high", "birthWeight": 362, "lifeExp": 79, "infantMort": 6, "gdpRank": 0.91, "eduAccess": 0.95, "healthAccess": 0.9, "currency": "$", "iso3": "usa", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 90027, "urbanShare": 0.8, "marryF": 26.9, "marryM": 28.8, "population": 341784857 },
        { "id": "et", "name": "\u57C3\u585E\u4FC4\u6BD4\u4E9A", "region": "africa", "incomeGroup": "low", "birthWeight": 426, "lifeExp": 68, "infantMort": 35, "gdpRank": 0.15, "eduAccess": 0.51, "healthAccess": 0.43, "currency": "Br", "iso3": "eth", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 3622, "urbanShare": 0.24, "marryF": 21.2, "marryM": 25.7, "population": 135472051 },
        { "id": "bd", "name": "\u5B5F\u52A0\u62C9\u56FD", "region": "southAsia", "incomeGroup": "mid", "birthWeight": 351, "lifeExp": 75, "infantMort": 24, "gdpRank": 0.32, "eduAccess": 0.7, "healthAccess": 0.6, "currency": "\u09F3", "iso3": "bgd", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 10154, "urbanShare": 0.33, "marryF": 18.6, "marryM": 25.4, "population": 175686899 },
        { "id": "br", "name": "\u5DF4\u897F", "region": "americas", "incomeGroup": "mid", "birthWeight": 258, "lifeExp": 76, "infantMort": 12, "gdpRank": 0.54, "eduAccess": 0.83, "healthAccess": 0.75, "currency": "R$", "iso3": "bra", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 23433, "urbanShare": 0.88, "marryF": 29.7, "marryM": 31.9, "population": 212812405 },
        { "id": "cd", "name": "\u521A\u679C\uFF08\u91D1\uFF09", "region": "africa", "incomeGroup": "low", "birthWeight": 461, "lifeExp": 62, "infantMort": 56, "gdpRank": 0.08, "eduAccess": 0.48, "healthAccess": 0.35, "currency": "FC", "iso3": "cod", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 1920, "urbanShare": 0.45, "marryF": 20.8, "marryM": 25.2, "population": 112832473 },
        { "id": "mx", "name": "\u58A8\u897F\u54E5", "region": "americas", "incomeGroup": "mid", "birthWeight": 204, "lifeExp": 75, "infantMort": 12, "gdpRank": 0.56, "eduAccess": 0.82, "healthAccess": 0.72, "currency": "$", "iso3": "mex", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 25868, "urbanShare": 0.8, "marryF": 23, "marryM": 25.5, "population": 131946900 },
        { "id": "ph", "name": "\u83F2\u5F8B\u5BBE", "region": "southEastAsia", "incomeGroup": "mid", "birthWeight": 186, "lifeExp": 70, "infantMort": 22, "gdpRank": 0.37, "eduAccess": 0.78, "healthAccess": 0.63, "currency": "\u20B1", "iso3": "phl", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 12577, "urbanShare": 0.56, "marryF": 24.4, "marryM": 27, "population": 116786962 },
        { "id": "eg", "name": "\u57C3\u53CA", "region": "mideast", "incomeGroup": "mid", "birthWeight": 248, "lifeExp": 72, "infantMort": 21, "gdpRank": 0.5, "eduAccess": 0.75, "healthAccess": 0.66, "currency": "E\xA3", "iso3": "egy", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 20204, "urbanShare": 0.43, "marryF": 22.7, "marryM": 26, "population": 118365995 },
        { "id": "vn", "name": "\u8D8A\u5357", "region": "southEastAsia", "incomeGroup": "mid", "birthWeight": 136, "lifeExp": 75, "infantMort": 12, "gdpRank": 0.45, "eduAccess": 0.85, "healthAccess": 0.74, "currency": "\u20AB", "iso3": "vnm", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 18088, "urbanShare": 0.39, "marryF": 22.7, "marryM": 26.2, "population": 101598527 },
        { "id": "jp", "name": "\u65E5\u672C", "region": "eastAsia", "incomeGroup": "high", "birthWeight": 70, "lifeExp": 84, "infantMort": 2, "gdpRank": 0.74, "eduAccess": 0.98, "healthAccess": 0.97, "currency": "\xA5", "iso3": "jpn", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 55422, "urbanShare": 0.92, "marryF": 29.7, "marryM": 31.2, "population": 123366734 },
        { "id": "tr", "name": "\u571F\u8033\u5176", "region": "mideast", "incomeGroup": "mid", "birthWeight": 94, "lifeExp": 77, "infantMort": 8, "gdpRank": 0.68, "eduAccess": 0.87, "healthAccess": 0.83, "currency": "\u20BA", "iso3": "tur", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 45288, "urbanShare": 0.89, "marryF": 24.2, "marryM": 27.5, "population": 85878556 },
        { "id": "de", "name": "\u5FB7\u56FD", "region": "europe", "incomeGroup": "high", "birthWeight": 68, "lifeExp": 81, "infantMort": 3, "gdpRank": 0.88, "eduAccess": 0.97, "healthAccess": 0.96, "currency": "\u20AC", "iso3": "deu", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 75407, "urbanShare": 0.82, "marryF": 31.7, "marryM": 34.1, "population": 83491249 },
        { "id": "gb", "name": "\u82F1\u56FD", "region": "europe", "incomeGroup": "high", "birthWeight": 69, "lifeExp": 81, "infantMort": 4, "gdpRank": 0.83, "eduAccess": 0.96, "healthAccess": 0.94, "currency": "\xA3", "iso3": "gbr", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 64606, "urbanShare": 0.83, "marryF": 31.8, "marryM": 33.2, "population": 69487e3 },
        { "id": "fr", "name": "\u6CD5\u56FD", "region": "europe", "incomeGroup": "high", "birthWeight": 67, "lifeExp": 83, "infantMort": 3, "gdpRank": 0.8, "eduAccess": 0.96, "healthAccess": 0.96, "currency": "\u20AC", "iso3": "fra", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 63975, "urbanShare": 0.79, "marryF": 31.6, "marryM": 33.4, "population": 68720337 },
        { "id": "kr", "name": "\u97E9\u56FD", "region": "eastAsia", "incomeGroup": "high", "birthWeight": 24, "lifeExp": 84, "infantMort": 2, "gdpRank": 0.79, "eduAccess": 0.97, "healthAccess": 0.95, "currency": "\u20A9", "iso3": "kor", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 63125, "urbanShare": 0.81, "marryF": 28.8, "marryM": 32, "population": 51684564 },
        { "id": "ru", "name": "\u4FC4\u7F57\u65AF", "region": "europe", "incomeGroup": "mid", "birthWeight": 121, "lifeExp": 73, "infantMort": 4, "gdpRank": 0.7, "eduAccess": 0.94, "healthAccess": 0.84, "currency": "\u20BD", "iso3": "rus", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 49568, "urbanShare": 0.75, "marryF": 24.4, "marryM": 27, "population": 143513328 },
        { "id": "ir", "name": "\u4F0A\u6717", "region": "mideast", "incomeGroup": "mid", "birthWeight": 116, "lifeExp": 78, "infantMort": 10, "gdpRank": 0.49, "eduAccess": 0.86, "healthAccess": 0.77, "currency": "\uFDFC", "iso3": "irn", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 19699, "urbanShare": 0.77, "marryF": 23.5, "marryM": 26.8, "population": 92417681 },
        { "id": "iq", "name": "\u4F0A\u62C9\u514B", "region": "mideast", "incomeGroup": "mid", "birthWeight": 120, "lifeExp": 72, "infantMort": 20, "gdpRank": 0.4, "eduAccess": 0.68, "healthAccess": 0.59, "currency": "\u0639.\u062F", "iso3": "irq", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 14267, "urbanShare": 0.7, "marryF": 22.8, "marryM": 26.1, "population": 47020774 },
        { "id": "th", "name": "\u6CF0\u56FD", "region": "southEastAsia", "incomeGroup": "mid", "birthWeight": 58, "lifeExp": 77, "infantMort": 8, "gdpRank": 0.57, "eduAccess": 0.88, "healthAccess": 0.84, "currency": "\u0E3F", "iso3": "tha", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 26250, "urbanShare": 0.63, "marryF": 24.1, "marryM": 27.4, "population": 71619863 },
        { "id": "mm", "name": "\u7F05\u7538", "region": "southEastAsia", "incomeGroup": "low", "birthWeight": 90, "lifeExp": 67, "infantMort": 33, "gdpRank": 0.24, "eduAccess": 0.65, "healthAccess": 0.49, "currency": "K", "iso3": "mmr", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 6012, "urbanShare": 0.31, "marryF": 26.1, "marryM": 27.6, "population": 54850648 },
        { "id": "ke", "name": "\u80AF\u5C3C\u4E9A", "region": "africa", "incomeGroup": "mid", "birthWeight": 155, "lifeExp": 64, "infantMort": 34, "gdpRank": 0.26, "eduAccess": 0.73, "healthAccess": 0.56, "currency": "KSh", "iso3": "ken", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 7016, "urbanShare": 0.32, "marryF": 22, "marryM": 26.6, "population": 57532493 },
        { "id": "tz", "name": "\u5766\u6851\u5C3C\u4E9A", "region": "africa", "incomeGroup": "low", "birthWeight": 246, "lifeExp": 67, "infantMort": 29, "gdpRank": 0.19, "eduAccess": 0.64, "healthAccess": 0.5, "currency": "TSh", "iso3": "tza", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 4471, "urbanShare": 0.37, "marryF": 21, "marryM": 25.1, "population": 70545865 },
        { "id": "ug", "name": "\u4E4C\u5E72\u8FBE", "region": "africa", "incomeGroup": "low", "birthWeight": 177, "lifeExp": 68, "infantMort": 36, "gdpRank": 0.14, "eduAccess": 0.61, "healthAccess": 0.45, "currency": "USh", "iso3": "uga", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 3488, "urbanShare": 0.32, "marryF": 20, "marryM": 24.3, "population": 51384894 },
        { "id": "mz", "name": "\u83AB\u6851\u6BD4\u514B", "region": "africa", "incomeGroup": "low", "birthWeight": 132, "lifeExp": 64, "infantMort": 44, "gdpRank": 0.07, "eduAccess": 0.5, "healthAccess": 0.38, "currency": "MT", "iso3": "moz", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 1698, "urbanShare": 0.37, "marryF": 18.9, "marryM": 23.3, "population": 35631653 },
        { "id": "ao", "name": "\u5B89\u54E5\u62C9", "region": "africa", "incomeGroup": "mid", "birthWeight": 145, "lifeExp": 65, "infantMort": 32, "gdpRank": 0.33, "eduAccess": 0.55, "healthAccess": 0.43, "currency": "Kz", "iso3": "ago", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 10251, "urbanShare": 0.71, "marryF": 19.4, "marryM": 24.5, "population": 39040039 },
        { "id": "sd", "name": "\u82CF\u4E39", "region": "africa", "incomeGroup": "low", "birthWeight": 170, "lifeExp": 67, "infantMort": 43, "gdpRank": 0.1, "eduAccess": 0.53, "healthAccess": 0.42, "currency": "\u062C.\u0633", "iso3": "sdn", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 2192, "urbanShare": 0.35, "marryF": 22.2, "marryM": 28.4, "population": 51662147 },
        { "id": "af", "name": "\u963F\u5BCC\u6C57", "region": "southAsia", "incomeGroup": "low", "birthWeight": 153, "lifeExp": 66, "infantMort": 48, "gdpRank": 0.1, "eduAccess": 0.4, "healthAccess": 0.35, "currency": "\u060B", "iso3": "afg", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 2236, "urbanShare": 0.26, "marryF": 21.5, "marryM": 24.6, "population": 43844111 },
        { "id": "ye", "name": "\u4E5F\u95E8", "region": "mideast", "incomeGroup": "low", "birthWeight": 144, "lifeExp": 69, "infantMort": 34, "gdpRank": 0.05, "eduAccess": 0.46, "healthAccess": 0.34, "currency": "\uFDFC", "iso3": "yem", "eduAccessEst": false, "healthAccessEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "urbanShare": 0.37, "marryF": 22.2, "marryM": 25.4, "population": 41773878 },
        { "id": "np", "name": "\u5C3C\u6CCA\u5C14", "region": "southAsia", "incomeGroup": "mid", "birthWeight": 56, "lifeExp": 71, "infantMort": 22, "gdpRank": 0.25, "eduAccess": 0.7, "healthAccess": 0.57, "currency": "\u20A8", "iso3": "npl", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 6175, "urbanShare": 0.67, "marryF": 19.9, "marryM": 23.7, "population": 29618118 },
        { "id": "kh", "name": "\u67EC\u57D4\u5BE8", "region": "southEastAsia", "incomeGroup": "mid", "birthWeight": 36, "lifeExp": 71, "infantMort": 16, "gdpRank": 0.29, "eduAccess": 0.67, "healthAccess": 0.56, "currency": "\u17DB", "iso3": "khm", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 8543, "urbanShare": 0.41, "marryF": 22, "marryM": 24.9, "population": 17847982 },
        { "id": "my", "name": "\u9A6C\u6765\u897F\u4E9A", "region": "southEastAsia", "incomeGroup": "mid", "birthWeight": 44, "lifeExp": 77, "infantMort": 7, "gdpRank": 0.65, "eduAccess": 0.9, "healthAccess": 0.86, "currency": "RM", "iso3": "mys", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 41498, "urbanShare": 0.77, "marryF": 25.7, "marryM": 28, "population": 35977838 },
        { "id": "sa", "name": "\u6C99\u7279\u963F\u62C9\u4F2F", "region": "mideast", "incomeGroup": "high", "birthWeight": 61, "lifeExp": 79, "infantMort": 5, "gdpRank": 0.86, "eduAccess": 0.9, "healthAccess": 0.87, "currency": "\uFDFC", "iso3": "sau", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 73784, "urbanShare": 0.85, "marryF": 24.6, "marryM": 27.2, "population": 36973555 },
        { "id": "ar", "name": "\u963F\u6839\u5EF7", "region": "americas", "incomeGroup": "mid", "birthWeight": 51, "lifeExp": 78, "infantMort": 8, "gdpRank": 0.6, "eduAccess": 0.9, "healthAccess": 0.8, "currency": "$", "iso3": "arg", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 32587, "urbanShare": 0.92, "marryF": 24.6, "marryM": 26.6, "population": 45851378 },
        { "id": "co", "name": "\u54E5\u4F26\u6BD4\u4E9A", "region": "americas", "incomeGroup": "mid", "birthWeight": 71, "lifeExp": 78, "infantMort": 11, "gdpRank": 0.53, "eduAccess": 0.83, "healthAccess": 0.75, "currency": "$", "iso3": "col", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 22640, "urbanShare": 0.79, "marryF": 22.2, "marryM": 24.8, "population": 53425635 },
        { "id": "pe", "name": "\u79D8\u9C81", "region": "americas", "incomeGroup": "mid", "birthWeight": 54, "lifeExp": 78, "infantMort": 11, "gdpRank": 0.47, "eduAccess": 0.83, "healthAccess": 0.7, "currency": "S/", "iso3": "per", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 18816, "urbanShare": 0.86, "marryF": 23.5, "marryM": 26.6, "population": 34576665 },
        { "id": "ve", "name": "\u59D4\u5185\u745E\u62C9", "region": "americas", "incomeGroup": "mid", "birthWeight": 43, "lifeExp": 73, "infantMort": 21, "gdpRank": 0.25, "eduAccess": 0.76, "healthAccess": 0.58, "currency": "Bs", "iso3": "ven", "eduAccessEst": false, "healthAccessEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "urbanShare": 0.89, "marryF": 22.7, "marryM": 26, "population": 28516896 },
        { "id": "pl", "name": "\u6CE2\u5170", "region": "europe", "incomeGroup": "high", "birthWeight": 25, "lifeExp": 78, "infantMort": 4, "gdpRank": 0.74, "eduAccess": 0.95, "healthAccess": 0.88, "currency": "z\u0142", "iso3": "pol", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 54262, "urbanShare": 0.6, "marryF": 25.3, "marryM": 28, "population": 36435861 },
        { "id": "ua", "name": "\u4E4C\u514B\u5170", "region": "europe", "incomeGroup": "mid", "birthWeight": 21, "lifeExp": 75, "infantMort": 8, "gdpRank": 0.47, "eduAccess": 0.91, "healthAccess": 0.74, "currency": "\u20B4", "iso3": "ukr", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 18905, "urbanShare": 0.7, "marryF": 23.1, "marryM": 25.9, "population": 38980376 },
        { "id": "es", "name": "\u897F\u73ED\u7259", "region": "europe", "incomeGroup": "high", "birthWeight": 32, "lifeExp": 84, "infantMort": 3, "gdpRank": 0.77, "eduAccess": 0.96, "healthAccess": 0.95, "currency": "\u20AC", "iso3": "esp", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 59868, "urbanShare": 0.81, "marryF": 29.3, "marryM": 31.6, "population": 49355143 },
        { "id": "it", "name": "\u610F\u5927\u5229", "region": "europe", "incomeGroup": "high", "birthWeight": 37, "lifeExp": 84, "infantMort": 2, "gdpRank": 0.78, "eduAccess": 0.96, "healthAccess": 0.95, "currency": "\u20AC", "iso3": "ita", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 62803, "urbanShare": 0.7, "marryF": 30.6, "marryM": 34, "population": 58915656 },
        { "id": "ca", "name": "\u52A0\u62FF\u5927", "region": "americas", "incomeGroup": "high", "birthWeight": 37, "lifeExp": 82, "infantMort": 5, "gdpRank": 0.84, "eduAccess": 0.97, "healthAccess": 0.94, "currency": "C$", "iso3": "can", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 66746, "urbanShare": 0.83, "marryF": 26.6, "marryM": 28.6, "population": 41651653 },
        { "id": "au", "name": "\u6FB3\u5927\u5229\u4E9A", "region": "oceania", "incomeGroup": "high", "birthWeight": 30, "lifeExp": 83, "infantMort": 3, "gdpRank": 0.85, "eduAccess": 0.97, "healthAccess": 0.95, "currency": "A$", "iso3": "aus", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 71934, "urbanShare": 0.88, "marryF": 29.7, "marryM": 31.6, "population": 27614411 },
        { "id": "nl", "name": "\u8377\u5170", "region": "europe", "incomeGroup": "high", "birthWeight": 17, "lifeExp": 82, "infantMort": 3, "gdpRank": 0.9, "eduAccess": 0.98, "healthAccess": 0.97, "currency": "\u20AC", "iso3": "nld", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 87320, "urbanShare": 0.96, "marryF": 31.5, "marryM": 33.9, "population": 18087633 },
        { "id": "se", "name": "\u745E\u5178", "region": "europe", "incomeGroup": "high", "birthWeight": 10, "lifeExp": 84, "infantMort": 2, "gdpRank": 0.86, "eduAccess": 0.98, "healthAccess": 0.97, "currency": "kr", "iso3": "swe", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 72529, "urbanShare": 0.89, "marryF": 31.4, "marryM": 33.5, "population": 10596620 },
        { "id": "kz", "name": "\u54C8\u8428\u514B\u65AF\u5766", "region": "europe", "incomeGroup": "mid", "birthWeight": 41, "lifeExp": 75, "infantMort": 7, "gdpRank": 0.67, "eduAccess": 0.92, "healthAccess": 0.78, "currency": "\u20B8", "iso3": "kaz", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 44293, "urbanShare": 0.62, "marryF": 25.1, "marryM": 28.1, "population": 20843754 },
        { "id": "pt", "name": "\u8461\u8404\u7259", "region": "europe", "incomeGroup": "high", "birthWeight": 9, "lifeExp": 82, "infantMort": 3, "gdpRank": 0.73, "eduAccess": 0.96, "healthAccess": 0.95, "currency": "\u20AC", "iso3": "prt", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 53146, "urbanShare": 0.61, "marryF": 25.6, "marryM": 28.3, "population": 10804871 },
        { "id": "gr", "name": "\u5E0C\u814A", "region": "europe", "incomeGroup": "high", "birthWeight": 7, "lifeExp": 82, "infantMort": 3, "gdpRank": 0.68, "eduAccess": 0.95, "healthAccess": 0.93, "currency": "\u20AC", "iso3": "grc", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 45264, "urbanShare": 0.79, "marryF": 26.9, "marryM": 31.3, "population": 10413962 },
        { "id": "cz", "name": "\u6377\u514B", "region": "europe", "incomeGroup": "high", "birthWeight": 8, "lifeExp": 80, "infantMort": 2, "gdpRank": 0.78, "eduAccess": 0.96, "healthAccess": 0.94, "currency": "K\u010D", "iso3": "cze", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 60487, "urbanShare": 0.73, "marryF": 30.2, "marryM": 32.6, "population": 10886878 },
        { "id": "sk", "name": "\u65AF\u6D1B\u4F10\u514B", "region": "europe", "incomeGroup": "high", "birthWeight": 5, "lifeExp": 78, "infantMort": 5, "gdpRank": 0.69, "eduAccess": 0.95, "healthAccess": 0.92, "currency": "\u20AC", "iso3": "svk", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 49309, "urbanShare": 0.53, "marryF": 29.1, "marryM": 31.4, "population": 5413813 },
        { "id": "hu", "name": "\u5308\u7259\u5229", "region": "europe", "incomeGroup": "high", "birthWeight": 8, "lifeExp": 77, "infantMort": 3, "gdpRank": 0.71, "eduAccess": 0.95, "healthAccess": 0.93, "currency": "Ft", "iso3": "hun", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 49838, "urbanShare": 0.71, "marryF": 31.1, "marryM": 33.3, "population": 9514251 },
        { "id": "ro", "name": "\u7F57\u9A6C\u5C3C\u4E9A", "region": "europe", "incomeGroup": "mid", "birthWeight": 14, "lifeExp": 76, "infantMort": 6, "gdpRank": 0.71, "eduAccess": 0.93, "healthAccess": 0.9, "currency": "lei", "iso3": "rou", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 50895, "urbanShare": 0.52, "marryF": 26.6, "marryM": 29.8, "population": 19020271 },
        { "id": "bg", "name": "\u4FDD\u52A0\u5229\u4E9A", "region": "europe", "incomeGroup": "mid", "birthWeight": 5, "lifeExp": 76, "infantMort": 5, "gdpRank": 0.67, "eduAccess": 0.94, "healthAccess": 0.9, "currency": "\u043B\u0432", "iso3": "bgr", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 44451, "urbanShare": 0.74, "marryF": 26.2, "marryM": 29.8, "population": 6433302 },
        { "id": "rs", "name": "\u585E\u5C14\u7EF4\u4E9A", "region": "europe", "incomeGroup": "mid", "birthWeight": 6, "lifeExp": 76, "infantMort": 5, "gdpRank": 0.62, "eduAccess": 0.93, "healthAccess": 0.89, "currency": "RSD", "iso3": "srb", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 33910, "urbanShare": 0.63, "marryF": 25.9, "marryM": 29.8, "population": 6549143 },
        { "id": "hr", "name": "\u514B\u7F57\u5730\u4E9A", "region": "europe", "incomeGroup": "high", "birthWeight": 3, "lifeExp": 79, "infantMort": 4, "gdpRank": 0.72, "eduAccess": 0.95, "healthAccess": 0.93, "currency": "\u20AC", "iso3": "hrv", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 50946, "urbanShare": 0.58, "marryF": 26.2, "marryM": 29.8, "population": 3876200 },
        { "id": "lt", "name": "\u7ACB\u9676\u5B9B", "region": "europe", "incomeGroup": "high", "birthWeight": 2, "lifeExp": 77, "infantMort": 3, "gdpRank": 0.75, "eduAccess": 0.96, "healthAccess": 0.94, "currency": "\u20AC", "iso3": "ltu", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 56838, "urbanShare": 0.69, "marryF": 29.1, "marryM": 31.7, "population": 2888774 },
        { "id": "lv", "name": "\u62C9\u8131\u7EF4\u4E9A", "region": "europe", "incomeGroup": "high", "birthWeight": 1, "lifeExp": 76, "infantMort": 2, "gdpRank": 0.69, "eduAccess": 0.95, "healthAccess": 0.93, "currency": "\u20AC", "iso3": "lva", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 46137, "urbanShare": 0.69, "marryF": 29.9, "marryM": 32.4, "population": 1847785 },
        { "id": "ee", "name": "\u7231\u6C99\u5C3C\u4E9A", "region": "europe", "incomeGroup": "high", "birthWeight": 1, "lifeExp": 79, "infantMort": 2, "gdpRank": 0.72, "eduAccess": 0.97, "healthAccess": 0.95, "currency": "\u20AC", "iso3": "est", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 52106, "urbanShare": 0.71, "marryF": 24.5, "marryM": 26.7, "population": 1366475 },
        { "id": "fi", "name": "\u82AC\u5170", "region": "europe", "incomeGroup": "high", "birthWeight": 4, "lifeExp": 82, "infantMort": 2, "gdpRank": 0.83, "eduAccess": 0.98, "healthAccess": 0.97, "currency": "\u20AC", "iso3": "fin", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 65884, "urbanShare": 0.75, "marryF": 30.2, "marryM": 31.9, "population": 5646436 },
        { "id": "dk", "name": "\u4E39\u9EA6", "region": "europe", "incomeGroup": "high", "birthWeight": 6, "lifeExp": 82, "infantMort": 4, "gdpRank": 0.9, "eduAccess": 0.98, "healthAccess": 0.97, "currency": "kr", "iso3": "dnk", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 83218, "urbanShare": 0.89, "marryF": 31, "marryM": 32.8, "population": 6009169 },
        { "id": "no", "name": "\u632A\u5A01", "region": "europe", "incomeGroup": "high", "birthWeight": 5, "lifeExp": 83, "infantMort": 2, "gdpRank": 0.92, "eduAccess": 0.98, "healthAccess": 0.97, "currency": "kr", "iso3": "nor", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 104044, "urbanShare": 0.84, "marryF": 31.8, "marryM": 33.9, "population": 5610870 },
        { "id": "ie", "name": "\u7231\u5C14\u5170", "region": "europe", "incomeGroup": "high", "birthWeight": 5, "lifeExp": 83, "infantMort": 3, "gdpRank": 0.94, "eduAccess": 0.97, "healthAccess": 0.96, "currency": "\u20AC", "iso3": "irl", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 155089, "urbanShare": 0.65, "marryF": 31.8, "marryM": 33, "population": 5484367 },
        { "id": "at", "name": "\u5965\u5730\u5229", "region": "europe", "incomeGroup": "high", "birthWeight": 8, "lifeExp": 82, "infantMort": 3, "gdpRank": 0.88, "eduAccess": 0.97, "healthAccess": 0.96, "currency": "\u20AC", "iso3": "aut", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 76778, "urbanShare": 0.7, "marryF": 31, "marryM": 33.6, "population": 9208163 },
        { "id": "ch", "name": "\u745E\u58EB", "region": "europe", "incomeGroup": "high", "birthWeight": 8, "lifeExp": 84, "infantMort": 3, "gdpRank": 0.92, "eduAccess": 0.98, "healthAccess": 0.98, "currency": "CHF", "iso3": "che", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 102513, "urbanShare": 0.86, "marryF": 29.8, "marryM": 32.7, "population": 9092436 },
        { "id": "be", "name": "\u6BD4\u5229\u65F6", "region": "europe", "incomeGroup": "high", "birthWeight": 11, "lifeExp": 82, "infantMort": 3, "gdpRank": 0.87, "eduAccess": 0.97, "healthAccess": 0.96, "currency": "\u20AC", "iso3": "bel", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 74676, "urbanShare": 0.88, "marryF": 30.7, "marryM": 33, "population": 11941781 },
        { "id": "uz", "name": "\u4E4C\u5179\u522B\u514B\u65AF\u5766", "region": "southAsia", "incomeGroup": "mid", "birthWeight": 95, "lifeExp": 73, "infantMort": 13, "gdpRank": 0.39, "eduAccess": 0.85, "healthAccess": 0.72, "currency": "so'm", "iso3": "uzb", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 13601, "urbanShare": 0.51, "marryF": 20.6, "marryM": 23.7, "population": 37053428 },
        { "id": "tj", "name": "\u5854\u5409\u514B\u65AF\u5766", "region": "southAsia", "incomeGroup": "mid", "birthWeight": 27, "lifeExp": 72, "infantMort": 24, "gdpRank": 0.24, "eduAccess": 0.78, "healthAccess": 0.6, "currency": "\u0405\u041C", "iso3": "tjk", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 5923, "urbanShare": 0.26, "marryF": 22.1, "marryM": 24.7, "population": 10786734 },
        { "id": "kg", "name": "\u5409\u5C14\u5409\u65AF\u65AF\u5766", "region": "southAsia", "incomeGroup": "mid", "birthWeight": 14, "lifeExp": 72, "infantMort": 15, "gdpRank": 0.31, "eduAccess": 0.85, "healthAccess": 0.68, "currency": "\u0441\u043E\u043C", "iso3": "kgz", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 9220, "urbanShare": 0.35, "marryF": 23.2, "marryM": 26.3, "population": 7343064 },
        { "id": "tm", "name": "\u571F\u5E93\u66FC\u65AF\u5766", "region": "southAsia", "incomeGroup": "mid", "birthWeight": 16, "lifeExp": 70, "infantMort": 30, "gdpRank": 0.52, "eduAccess": 0.82, "healthAccess": 0.66, "currency": "TMT", "iso3": "tkm", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 22602, "urbanShare": 0.47, "marryF": 23.4, "marryM": 26.5, "population": 7618847 },
        { "id": "mn", "name": "\u8499\u53E4", "region": "eastAsia", "incomeGroup": "mid", "birthWeight": 6, "lifeExp": 72, "infantMort": 11, "gdpRank": 0.51, "eduAccess": 0.9, "healthAccess": 0.75, "currency": "\u20AE", "iso3": "mng", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 20798, "urbanShare": 0.71, "marryF": 24.2, "marryM": 26.2, "population": 3568978 },
        { "id": "lk", "name": "\u65AF\u91CC\u5170\u5361", "region": "southAsia", "incomeGroup": "mid", "birthWeight": 22, "lifeExp": 78, "infantMort": 5, "gdpRank": 0.44, "eduAccess": 0.92, "healthAccess": 0.85, "currency": "Rs", "iso3": "lka", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 17065, "urbanShare": 0.2, "marryF": 23.6, "marryM": 26.7, "population": 21756e3 },
        { "id": "bt", "name": "\u4E0D\u4E39", "region": "southAsia", "incomeGroup": "mid", "birthWeight": 1, "lifeExp": 73, "infantMort": 14, "gdpRank": 0.48, "eduAccess": 0.75, "healthAccess": 0.7, "currency": "Nu", "iso3": "btn", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 19594, "urbanShare": 0.43, "marryF": 22.8, "marryM": 25.4, "population": 796682 },
        { "id": "mv", "name": "\u9A6C\u5C14\u4EE3\u592B", "region": "southAsia", "incomeGroup": "high", "birthWeight": 1, "lifeExp": 81, "infantMort": 5, "gdpRank": 0.58, "eduAccess": 0.93, "healthAccess": 0.9, "currency": "Rf", "iso3": "mdv", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 28555, "urbanShare": 0.43, "marryF": 22.4, "marryM": 25.5, "population": 529676 },
        { "id": "sg", "name": "\u65B0\u52A0\u5761", "region": "southEastAsia", "incomeGroup": "high", "birthWeight": 5, "lifeExp": 83, "infantMort": 2, "gdpRank": 0.95, "eduAccess": 0.99, "healthAccess": 0.98, "currency": "S$", "iso3": "sgp", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 163354, "urbanShare": 1, "marryF": 27.9, "marryM": 30.4, "population": 6111175 },
        { "id": "tw", "name": "\u4E2D\u56FD\u53F0\u6E7E", "region": "eastAsia", "incomeGroup": "high", "birthWeight": 14, "lifeExp": 81, "infantMort": 4, "gdpRank": 0.9, "eduAccess": 0.97, "healthAccess": 0.96, "currency": "NT$", "iso3": "twn", "eduAccessEst": false, "healthAccessEst": false, "marryF": 28, "marryM": 29.5, "population": 26571036 },
        { "id": "hk", "name": "\u4E2D\u56FD\u9999\u6E2F", "region": "eastAsia", "incomeGroup": "high", "birthWeight": 4, "lifeExp": 85, "infantMort": 2, "gdpRank": 0.89, "eduAccess": 0.98, "healthAccess": 0.97, "currency": "HK$", "iso3": "hkg", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024 }, "gdpPpp": 80423, "urbanShare": 1, "marryF": 30.3, "marryM": 32.8, "population": 7498900 },
        { "id": "la", "name": "\u8001\u631D", "region": "southEastAsia", "incomeGroup": "mid", "birthWeight": 16, "lifeExp": 69, "infantMort": 27, "gdpRank": 0.33, "eduAccess": 0.72, "healthAccess": 0.58, "currency": "\u20AD", "iso3": "lao", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 10383, "urbanShare": 0.4, "marryF": 21.7, "marryM": 24.7, "population": 7873046 },
        { "id": "dz", "name": "\u963F\u5C14\u53CA\u5229\u4E9A", "region": "africa", "incomeGroup": "mid", "birthWeight": 89, "lifeExp": 76, "infantMort": 20, "gdpRank": 0.46, "eduAccess": 0.85, "healthAccess": 0.78, "currency": "DZD", "iso3": "dza", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 18586, "urbanShare": 0.76, "marryF": 29.5, "marryM": 33, "population": 47435312 },
        { "id": "ma", "name": "\u6469\u6D1B\u54E5", "region": "africa", "incomeGroup": "mid", "birthWeight": 63, "lifeExp": 75, "infantMort": 15, "gdpRank": 0.34, "eduAccess": 0.78, "healthAccess": 0.7, "currency": "DH", "iso3": "mar", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 11112, "urbanShare": 0.63, "marryF": 26.4, "marryM": 31.2, "population": 38430770 },
        { "id": "tn", "name": "\u7A81\u5C3C\u65AF", "region": "africa", "incomeGroup": "mid", "birthWeight": 17, "lifeExp": 77, "infantMort": 10, "gdpRank": 0.41, "eduAccess": 0.88, "healthAccess": 0.8, "currency": "DT", "iso3": "tun", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 15233, "urbanShare": 0.71, "marryF": 28.7, "marryM": 32.6, "population": 12348573 },
        { "id": "ly", "name": "\u5229\u6BD4\u4E9A", "region": "africa", "incomeGroup": "mid", "birthWeight": 12, "lifeExp": 71, "infantMort": 8, "gdpRank": 0.43, "eduAccess": 0.85, "healthAccess": 0.75, "currency": "LD", "iso3": "lby", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 16521, "urbanShare": 0.88, "marryF": 31.2, "marryM": 33.9, "population": 7458555 },
        { "id": "gh", "name": "\u52A0\u7EB3", "region": "africa", "incomeGroup": "mid", "birthWeight": 91, "lifeExp": 66, "infantMort": 28, "gdpRank": 0.3, "eduAccess": 0.68, "healthAccess": 0.55, "currency": "\u20B5", "iso3": "gha", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 8610, "urbanShare": 0.59, "marryF": 23.4, "marryM": 27.7, "population": 35064272 },
        { "id": "ci", "name": "\u79D1\u7279\u8FEA\u74E6", "region": "africa", "incomeGroup": "low", "birthWeight": 103, "lifeExp": 62, "infantMort": 45, "gdpRank": 0.28, "eduAccess": 0.55, "healthAccess": 0.42, "currency": "FCFA", "iso3": "civ", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 8209, "urbanShare": 0.55, "marryF": 21.9, "marryM": 28, "population": 32711547 },
        { "id": "sn", "name": "\u585E\u5185\u52A0\u5C14", "region": "africa", "incomeGroup": "low", "birthWeight": 55, "lifeExp": 69, "infantMort": 29, "gdpRank": 0.23, "eduAccess": 0.58, "healthAccess": 0.5, "currency": "FCFA", "iso3": "sen", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 5463, "urbanShare": 0.56, "marryF": 21.6, "marryM": 30, "population": 18931966 },
        { "id": "ml", "name": "\u9A6C\u91CC", "region": "africa", "incomeGroup": "low", "birthWeight": 100, "lifeExp": 61, "infantMort": 48, "gdpRank": 0.15, "eduAccess": 0.45, "healthAccess": 0.35, "currency": "FCFA", "iso3": "mli", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 3503, "urbanShare": 0.32, "marryF": 17.8, "marryM": 24, "population": 25198821 },
        { "id": "bf", "name": "\u5E03\u57FA\u7EB3\u6CD5\u7D22", "region": "africa", "incomeGroup": "low", "birthWeight": 75, "lifeExp": 61, "infantMort": 44, "gdpRank": 0.12, "eduAccess": 0.45, "healthAccess": 0.36, "currency": "FCFA", "iso3": "bfa", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 3072, "urbanShare": 0.29, "marryF": 19.5, "marryM": 25.3, "population": 24074580 },
        { "id": "ne", "name": "\u5C3C\u65E5\u5C14", "region": "africa", "incomeGroup": "low", "birthWeight": 116, "lifeExp": 61, "infantMort": 66, "gdpRank": 0.09, "eduAccess": 0.4, "healthAccess": 0.33, "currency": "FCFA", "iso3": "ner", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 2177, "urbanShare": 0.18, "marryF": 17.6, "marryM": 25.1, "population": 27917831 },
        { "id": "td", "name": "\u4E4D\u5F97", "region": "africa", "incomeGroup": "low", "birthWeight": 91, "lifeExp": 55, "infantMort": 56, "gdpRank": 0.11, "eduAccess": 0.42, "healthAccess": 0.3, "currency": "FCFA", "iso3": "tcd", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 2903, "urbanShare": 0.28, "marryF": 18.3, "marryM": 24.5, "population": 21003705 },
        { "id": "so", "name": "\u7D22\u9A6C\u91CC", "region": "africa", "incomeGroup": "low", "birthWeight": 83, "lifeExp": 59, "infantMort": 65, "gdpRank": 0.06, "eduAccess": 0.35, "healthAccess": 0.28, "currency": "Sh", "iso3": "som", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 1643, "urbanShare": 0.55, "marryF": 21.7, "marryM": 27, "population": 19654739 },
        { "id": "zw", "name": "\u6D25\u5DF4\u5E03\u97E6", "region": "africa", "incomeGroup": "low", "birthWeight": 51, "lifeExp": 63, "infantMort": 62, "gdpRank": 0.25, "eduAccess": 0.7, "healthAccess": 0.48, "currency": "$", "iso3": "zwe", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 6470, "urbanShare": 0.4, "marryF": 20.6, "marryM": 25.5, "population": 16950795 },
        { "id": "mg", "name": "\u9A6C\u8FBE\u52A0\u65AF\u52A0", "region": "africa", "incomeGroup": "low", "birthWeight": 104, "lifeExp": 64, "infantMort": 43, "gdpRank": 0.08, "eduAccess": 0.55, "healthAccess": 0.4, "currency": "Ar", "iso3": "mdg", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 1952, "urbanShare": 0.33, "marryF": 19, "marryM": 22.4, "population": 32740678 },
        { "id": "zm", "name": "\u8D5E\u6BD4\u4E9A", "region": "africa", "incomeGroup": "low", "birthWeight": 72, "lifeExp": 67, "infantMort": 35, "gdpRank": 0.18, "eduAccess": 0.62, "healthAccess": 0.48, "currency": "ZMW", "iso3": "zmb", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 4379, "urbanShare": 0.46, "marryF": 21.1, "marryM": 25.5, "population": 21913874 },
        { "id": "bw", "name": "\u535A\u8328\u74E6\u7EB3", "region": "africa", "incomeGroup": "mid", "birthWeight": 6, "lifeExp": 69, "infantMort": 32, "gdpRank": 0.51, "eduAccess": 0.8, "healthAccess": 0.65, "currency": "P", "iso3": "bwa", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 20698, "urbanShare": 0.68, "marryF": 26.4, "marryM": 30.9, "population": 2562122 },
        { "id": "na", "name": "\u7EB3\u7C73\u6BD4\u4E9A", "region": "africa", "incomeGroup": "mid", "birthWeight": 8, "lifeExp": 68, "infantMort": 36, "gdpRank": 0.35, "eduAccess": 0.78, "healthAccess": 0.62, "currency": "$", "iso3": "nam", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 11986, "urbanShare": 0.51, "marryF": 28.3, "marryM": 30.2, "population": 3092816 },
        { "id": "gt", "name": "\u5371\u5730\u9A6C\u62C9", "region": "americas", "incomeGroup": "mid", "birthWeight": 39, "lifeExp": 73, "infantMort": 17, "gdpRank": 0.41, "eduAccess": 0.7, "healthAccess": 0.6, "currency": "Q", "iso3": "gtm", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 15197, "urbanShare": 0.56, "marryF": 21.6, "marryM": 24.2, "population": 18687881 },
        { "id": "cu", "name": "\u53E4\u5DF4", "region": "americas", "incomeGroup": "mid", "birthWeight": 9, "lifeExp": 78, "infantMort": 7, "gdpRank": 0.55, "eduAccess": 0.95, "healthAccess": 0.9, "currency": "$", "iso3": "cub", "eduAccessEst": false, "healthAccessEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "urbanShare": 0.77, "marryF": 21.1, "marryM": 25.3, "population": 10937203 },
        { "id": "do", "name": "\u591A\u7C73\u5C3C\u52A0", "region": "americas", "incomeGroup": "mid", "birthWeight": 20, "lifeExp": 74, "infantMort": 28, "gdpRank": 0.59, "eduAccess": 0.85, "healthAccess": 0.72, "currency": "RD$", "iso3": "dom", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 28721, "urbanShare": 0.73, "marryF": 21, "marryM": 25.4, "population": 11520487 },
        { "id": "ht", "name": "\u6D77\u5730", "region": "americas", "incomeGroup": "low", "birthWeight": 26, "lifeExp": 65, "infantMort": 39, "gdpRank": 0.12, "eduAccess": 0.5, "healthAccess": 0.4, "currency": "G", "iso3": "hti", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 3134, "urbanShare": 0.56, "marryF": 22.2, "marryM": 27.5, "population": 11906095 },
        { "id": "hn", "name": "\u6D2A\u90FD\u62C9\u65AF", "region": "americas", "incomeGroup": "mid", "birthWeight": 24, "lifeExp": 73, "infantMort": 13, "gdpRank": 0.28, "eduAccess": 0.75, "healthAccess": 0.62, "currency": "L", "iso3": "hnd", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 7871, "urbanShare": 0.59, "marryF": 21.3, "marryM": 23.9, "population": 11005850 },
        { "id": "sv", "name": "\u8428\u5C14\u74E6\u591A", "region": "americas", "incomeGroup": "mid", "birthWeight": 10, "lifeExp": 72, "infantMort": 9, "gdpRank": 0.4, "eduAccess": 0.82, "healthAccess": 0.7, "currency": "$", "iso3": "slv", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 14101, "urbanShare": 0.76, "marryF": 22.5, "marryM": 25.5, "population": 6365503 },
        { "id": "ni", "name": "\u5C3C\u52A0\u62C9\u74DC", "region": "americas", "incomeGroup": "mid", "birthWeight": 13, "lifeExp": 75, "infantMort": 9, "gdpRank": 0.31, "eduAccess": 0.78, "healthAccess": 0.65, "currency": "C$", "iso3": "nic", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 9284, "urbanShare": 0.59, "marryF": 21, "marryM": 23.6, "population": 7007502 },
        { "id": "cr", "name": "\u54E5\u65AF\u8FBE\u9ECE\u52A0", "region": "americas", "incomeGroup": "high", "birthWeight": 5, "lifeExp": 81, "infantMort": 9, "gdpRank": 0.61, "eduAccess": 0.92, "healthAccess": 0.9, "currency": "\u20A1", "iso3": "cri", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 33815, "urbanShare": 0.8, "marryF": 23.9, "marryM": 27, "population": 5152950 },
        { "id": "pa", "name": "\u5DF4\u62FF\u9A6C", "region": "americas", "incomeGroup": "high", "birthWeight": 7, "lifeExp": 80, "infantMort": 12, "gdpRank": 0.66, "eduAccess": 0.88, "healthAccess": 0.85, "currency": "$", "iso3": "pan", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 43902, "urbanShare": 0.66, "marryF": 21.6, "marryM": 25.3, "population": 4571189 },
        { "id": "ec", "name": "\u5384\u74DC\u591A\u5C14", "region": "americas", "incomeGroup": "mid", "birthWeight": 27, "lifeExp": 78, "infantMort": 11, "gdpRank": 0.44, "eduAccess": 0.85, "healthAccess": 0.72, "currency": "$", "iso3": "ecu", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 16757, "urbanShare": 0.63, "marryF": 21.8, "marryM": 25, "population": 18289896 },
        { "id": "bo", "name": "\u73BB\u5229\u7EF4\u4E9A", "region": "americas", "incomeGroup": "mid", "birthWeight": 26, "lifeExp": 69, "infantMort": 14, "gdpRank": 0.38, "eduAccess": 0.85, "healthAccess": 0.65, "currency": "Bs", "iso3": "bol", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 12873, "urbanShare": 0.72, "marryF": 22.7, "marryM": 25.3, "population": 12581843 },
        { "id": "py", "name": "\u5DF4\u62C9\u572D", "region": "americas", "incomeGroup": "mid", "birthWeight": 14, "lifeExp": 74, "infantMort": 15, "gdpRank": 0.5, "eduAccess": 0.85, "healthAccess": 0.7, "currency": "\u20B2", "iso3": "pry", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 20181, "urbanShare": 0.7, "marryF": 22.9, "marryM": 25.5, "population": 7013078 },
        { "id": "uy", "name": "\u4E4C\u62C9\u572D", "region": "americas", "incomeGroup": "high", "birthWeight": 3, "lifeExp": 78, "infantMort": 6, "gdpRank": 0.65, "eduAccess": 0.93, "healthAccess": 0.9, "currency": "$U", "iso3": "ury", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 38315, "urbanShare": 0.96, "marryF": 24.8, "marryM": 27, "population": 3384688 },
        { "id": "pg", "name": "\u5DF4\u5E03\u4E9A\u65B0\u51E0\u5185\u4E9A", "region": "oceania", "incomeGroup": "low", "birthWeight": 26, "lifeExp": 66, "infantMort": 31, "gdpRank": 0.22, "eduAccess": 0.55, "healthAccess": 0.45, "currency": "K", "iso3": "png", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 5215, "urbanShare": 0.16, "marryF": 21.4, "marryM": 25, "population": 10762817 },
        { "id": "nz", "name": "\u65B0\u897F\u5170", "region": "oceania", "incomeGroup": "high", "birthWeight": 6, "lifeExp": 82, "infantMort": 4, "gdpRank": 0.76, "eduAccess": 0.98, "healthAccess": 0.96, "currency": "NZ$", "iso3": "nzl", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 57350, "urbanShare": 0.84, "marryF": 25.6, "marryM": 27, "population": 5324700 },
        { "id": "fj", "name": "\u6590\u6D4E", "region": "oceania", "incomeGroup": "mid", "birthWeight": 2, "lifeExp": 67, "infantMort": 24, "gdpRank": 0.43, "eduAccess": 0.9, "healthAccess": 0.75, "currency": "FJ$", "iso3": "fji", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 16338, "urbanShare": 0.6, "marryF": 22.9, "marryM": 26.1, "population": 933154 },
        { "id": "si", "name": "\u65AF\u6D1B\u6587\u5C3C\u4E9A", "region": "europe", "incomeGroup": "high", "birthWeight": 2, "lifeExp": 82, "infantMort": 2, "gdpRank": 0.76, "eduAccess": 0.97, "healthAccess": 0.95, "currency": "\u20AC", "iso3": "svn", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 59245, "urbanShare": 0.56, "marryF": 30.7, "marryM": 33.2, "population": 2130986 },
        { "id": "ss", "name": "\u5357\u82CF\u4E39", "region": "africa", "incomeGroup": "low", "birthWeight": 36, "lifeExp": 58, "infantMort": 72, "gdpRank": 0.05, "eduAccess": 0.35, "healthAccess": 0.3, "currency": "SSP", "iso3": "ssd", "eduAccessEst": false, "healthAccessEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "urbanShare": 0.22, "marryF": 20.7, "marryM": 27.1, "population": 12188788 },
        { "id": "mr", "name": "\u6BDB\u91CC\u5854\u5C3C\u4E9A", "region": "africa", "incomeGroup": "low", "birthWeight": 18, "lifeExp": 69, "infantMort": 30, "gdpRank": 0.27, "eduAccess": 0.55, "healthAccess": 0.45, "currency": "MRU", "iso3": "mrt", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 7676, "urbanShare": 0.61, "marryF": 21.8, "marryM": 29.4, "population": 5315065 },
        { "id": "sb", "name": "\u6240\u7F57\u95E8\u7FA4\u5C9B", "region": "oceania", "incomeGroup": "low", "birthWeight": 2, "lifeExp": 71, "infantMort": 16, "gdpRank": 0.11, "eduAccess": 0.7, "healthAccess": 0.55, "currency": "SI$", "iso3": "slb", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 2788, "urbanShare": 0.31, "marryF": 20.9, "marryM": 26.2, "population": 838645 },
        { "id": "ae", "name": "\u963F\u8054\u914B", "region": "mideast", "incomeGroup": "high", "birthWeight": 11, "lifeExp": 83, "infantMort": 4, "gdpRank": 0.89, "eduAccess": 0.95, "healthAccess": 0.94, "currency": "AED", "iso3": "are", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 79344, "urbanShare": 0.86, "marryF": 25.3, "marryM": 26.8, "population": 11513149 },
        { "id": "al", "name": "\u963F\u5C14\u5DF4\u5C3C\u4E9A", "region": "europe", "incomeGroup": "mid", "birthWeight": 2, "lifeExp": 80, "infantMort": 8, "gdpRank": 0.58, "eduAccess": 0.99, "healthAccess": 0.7, "currency": "Lek", "iso3": "alb", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 28221, "urbanShare": 0.59, "marryF": 25.1, "marryM": 29.2, "population": 2349580 },
        { "id": "am", "name": "\u4E9A\u7F8E\u5C3C\u4E9A", "region": "europe", "incomeGroup": "mid", "birthWeight": 3, "lifeExp": 78, "infantMort": 9, "gdpRank": 0.55, "eduAccess": 0.91, "healthAccess": 0.68, "currency": "\u058F", "iso3": "arm", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 24754, "urbanShare": 0.66, "marryF": 24.4, "marryM": 27.8, "population": 3086700 },
        { "id": "az", "name": "\u963F\u585E\u62DC\u7586", "region": "europe", "incomeGroup": "mid", "birthWeight": 10, "lifeExp": 75, "infantMort": 13, "gdpRank": 0.56, "eduAccess": 0.91, "healthAccess": 0.64, "currency": "\u20BC", "iso3": "aze", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 26113, "urbanShare": 0.59, "marryF": 24.4, "marryM": 28.2, "population": 10246996 },
        { "id": "bi", "name": "\u5E03\u9686\u8FEA", "region": "africa", "incomeGroup": "low", "birthWeight": 48, "lifeExp": 64, "infantMort": 31, "gdpRank": 0.05, "eduAccess": 0.3, "healthAccess": 0.46, "currency": "FBu", "iso3": "bdi", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 1248, "urbanShare": 0.26, "marryF": 22.1, "marryM": 25.4, "population": 14390003 },
        { "id": "bj", "name": "\u8D1D\u5B81", "region": "africa", "incomeGroup": "mid", "birthWeight": 50, "lifeExp": 61, "infantMort": 45, "gdpRank": 0.2, "eduAccess": 0.44, "healthAccess": 0.47, "currency": "FCFA", "iso3": "ben", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 4817, "urbanShare": 0.53, "marryF": 20.5, "marryM": 25.3, "population": 14814460 },
        { "id": "bh", "name": "\u5DF4\u6797", "region": "mideast", "incomeGroup": "high", "birthWeight": 2, "lifeExp": 81, "infantMort": 7, "gdpRank": 0.84, "eduAccess": 0.99, "healthAccess": 0.81, "currency": "BD", "iso3": "bhr", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 70997, "urbanShare": 1, "marryF": 26.3, "marryM": 30, "population": 1600366 },
        { "id": "ba", "name": "\u6CE2\u65AF\u5C3C\u4E9A\u548C\u9ED1\u585E\u54E5\u7EF4\u90A3", "region": "europe", "incomeGroup": "mid", "birthWeight": 2, "lifeExp": 78, "infantMort": 6, "gdpRank": 0.55, "eduAccess": 0.88, "healthAccess": 0.68, "currency": "KM", "iso3": "bih", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 25814, "urbanShare": 0.53, "marryF": 25.1, "marryM": 29.3, "population": 3140095 },
        { "id": "by", "name": "\u767D\u4FC4\u7F57\u65AF", "region": "europe", "incomeGroup": "mid", "birthWeight": 6, "lifeExp": 74, "infantMort": 2, "gdpRank": 0.63, "eduAccess": 0.95, "healthAccess": 0.63, "currency": "Br", "iso3": "blr", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 34716, "urbanShare": 0.79, "marryF": 24.6, "marryM": 26.9, "population": 9085991 },
        { "id": "cf", "name": "\u4E2D\u975E\u5171\u548C\u56FD", "region": "africa", "incomeGroup": "low", "birthWeight": 25, "lifeExp": 58, "infantMort": 59, "gdpRank": 0.06, "eduAccess": 0.3, "healthAccess": 0.39, "currency": "FCFA", "iso3": "caf", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 1314, "urbanShare": 0.45, "marryF": 19.4, "marryM": 24.4, "population": 5513282 },
        { "id": "cl", "name": "\u667A\u5229", "region": "americas", "incomeGroup": "high", "birthWeight": 17, "lifeExp": 81, "infantMort": 6, "gdpRank": 0.64, "eduAccess": 0.99, "healthAccess": 0.81, "currency": "$", "iso3": "chl", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 37774, "urbanShare": 0.89, "marryF": 27.4, "marryM": 29.3, "population": 19859921 },
        { "id": "cm", "name": "\u5580\u9EA6\u9686", "region": "africa", "incomeGroup": "mid", "birthWeight": 100, "lifeExp": 64, "infantMort": 40, "gdpRank": 0.23, "eduAccess": 0.45, "healthAccess": 0.51, "currency": "FCFA", "iso3": "cmr", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 5788, "urbanShare": 0.56, "marryF": 21.3, "marryM": 27, "population": 29879337 },
        { "id": "cg", "name": "\u521A\u679C\u5171\u548C\u56FD", "region": "africa", "incomeGroup": "mid", "birthWeight": 20, "lifeExp": 66, "infantMort": 27, "gdpRank": 0.27, "eduAccess": 0.72, "healthAccess": 0.53, "currency": "FCFA", "iso3": "cog", "eduAccessEst": true, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 7248, "urbanShare": 0.64, "marryF": 21.9, "marryM": 25.8, "population": 6484437 },
        { "id": "km", "name": "\u79D1\u6469\u7F57", "region": "africa", "incomeGroup": "mid", "birthWeight": 2, "lifeExp": 67, "infantMort": 35, "gdpRank": 0.18, "eduAccess": 0.55, "healthAccess": 0.54, "currency": "CF", "iso3": "com", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 4238, "urbanShare": 0.34, "marryF": 23.6, "marryM": 28.5, "population": 882847 },
        { "id": "cv", "name": "\u4F5B\u5F97\u89D2", "region": "africa", "incomeGroup": "mid", "birthWeight": 1, "lifeExp": 76, "infantMort": 11, "gdpRank": 0.36, "eduAccess": 0.96, "healthAccess": 0.65, "currency": "Esc", "iso3": "cpv", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 12165, "urbanShare": 0.78, "marryF": 22.8, "marryM": 27.9, "population": 527326 },
        { "id": "cy", "name": "\u585E\u6D66\u8DEF\u65AF", "region": "europe", "incomeGroup": "high", "birthWeight": 1, "lifeExp": 82, "infantMort": 4, "gdpRank": 0.82, "eduAccess": 0.99, "healthAccess": 0.82, "currency": "\u20AC", "iso3": "cyp", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 64575, "urbanShare": 0.67, "marryF": 27.9, "marryM": 30.8, "population": 1370754 },
        { "id": "dj", "name": "\u5409\u5E03\u63D0", "region": "africa", "incomeGroup": "mid", "birthWeight": 2, "lifeExp": 66, "infantMort": 43, "gdpRank": 0.29, "eduAccess": 0.72, "healthAccess": 0.53, "currency": "DJF", "iso3": "dji", "eduAccessEst": true, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 8452, "urbanShare": 0.73, "marryF": 27.7, "marryM": 30.8, "population": 1184076 },
        { "id": "er", "name": "\u5384\u7ACB\u7279\u91CC\u4E9A", "region": "africa", "incomeGroup": "low", "birthWeight": 10, "lifeExp": 69, "infantMort": 25, "gdpRank": 0.15, "eduAccess": 0.44, "healthAccess": 0.52, "currency": "Nfk", "iso3": "eri", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": true, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "urbanShare": 0.35, "marryF": 20.6, "marryM": 25.2, "population": 3607003 },
        { "id": "ga", "name": "\u52A0\u84EC", "region": "africa", "incomeGroup": "mid", "birthWeight": 7, "lifeExp": 69, "infantMort": 26, "gdpRank": 0.52, "eduAccess": 0.7, "healthAccess": 0.57, "currency": "FCFA", "iso3": "gab", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 22218, "urbanShare": 0.92, "marryF": 22.1, "marryM": 26.2, "population": 2593130 },
        { "id": "ge", "name": "\u683C\u9C81\u5409\u4E9A", "region": "europe", "incomeGroup": "mid", "birthWeight": 4, "lifeExp": 75, "infantMort": 8, "gdpRank": 0.6, "eduAccess": 0.99, "healthAccess": 0.64, "currency": "\u20BE", "iso3": "geo", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 29414, "urbanShare": 0.61, "marryF": 23.4, "marryM": 26, "population": 3935766 },
        { "id": "gn", "name": "\u51E0\u5185\u4E9A", "region": "africa", "incomeGroup": "mid", "birthWeight": 50, "lifeExp": 61, "infantMort": 60, "gdpRank": 0.21, "eduAccess": 0.72, "healthAccess": 0.47, "currency": "FG", "iso3": "gin", "eduAccessEst": true, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 4935, "urbanShare": 0.39, "marryF": 19.3, "marryM": 26.3, "population": 15099727 },
        { "id": "gp", "name": "\u74DC\u5730\u6D1B\u666E", "region": "americas", "incomeGroup": "high", "birthWeight": 1, "lifeExp": 83, "infantMort": 3, "gdpRank": 0.8, "eduAccess": 0.99, "healthAccess": 0.84, "currency": "\u20AC", "iso3": "glp", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiProxy": "FRA", "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 63975, "urbanShare": 0.79, "marryF": 31.6, "marryM": 34.2, "population": 11520487 },
        { "id": "gm", "name": "\u5188\u6BD4\u4E9A", "region": "africa", "incomeGroup": "low", "birthWeight": 8, "lifeExp": 66, "infantMort": 33, "gdpRank": 0.16, "eduAccess": 0.99, "healthAccess": 0.48, "currency": "D", "iso3": "gmb", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 3706, "urbanShare": 0.65, "marryF": 19.6, "marryM": 28.4, "population": 2822093 },
        { "id": "gw", "name": "\u51E0\u5185\u4E9A\u6BD4\u7ECD", "region": "africa", "incomeGroup": "low", "birthWeight": 7, "lifeExp": 64, "infantMort": 42, "gdpRank": 0.14, "eduAccess": 0.52, "healthAccess": 0.46, "currency": "FCFA", "iso3": "gnb", "eduAccessEst": true, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 3293, "urbanShare": 0.47, "marryF": 21.7, "marryM": 27, "population": 2249515 },
        { "id": "gq", "name": "\u8D64\u9053\u51E0\u5185\u4E9A", "region": "africa", "incomeGroup": "mid", "birthWeight": 6, "lifeExp": 64, "infantMort": 48, "gdpRank": 0.42, "eduAccess": 0.72, "healthAccess": 0.51, "currency": "FCFA", "iso3": "gnq", "eduAccessEst": true, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 16133, "urbanShare": 0.72, "marryF": 21.7, "marryM": 26.9, "population": 1938431 },
        { "id": "gf", "name": "\u6CD5\u5C5E\u572D\u4E9A\u90A3", "region": "americas", "incomeGroup": "high", "birthWeight": 1, "lifeExp": 83, "infantMort": 3, "gdpRank": 0.81, "eduAccess": 0.99, "healthAccess": 0.84, "currency": "\u20AC", "iso3": "guf", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiProxy": "FRA", "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 63975, "urbanShare": 0.79, "marryF": 32, "marryM": 33.7, "population": 11520487 },
        { "id": "gy", "name": "\u572D\u4E9A\u90A3", "region": "americas", "incomeGroup": "high", "birthWeight": 2, "lifeExp": 70, "infantMort": 23, "gdpRank": 0.91, "eduAccess": 0.91, "healthAccess": 0.68, "currency": "G$", "iso3": "guy", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 97899, "urbanShare": 0.26, "marryF": 21.5, "marryM": 25.4, "population": 835986 },
        { "id": "il", "name": "\u4EE5\u8272\u5217", "region": "mideast", "incomeGroup": "high", "birthWeight": 19, "lifeExp": 83, "infantMort": 3, "gdpRank": 0.77, "eduAccess": 0.99, "healthAccess": 0.84, "currency": "\u20AA", "iso3": "isr", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 59717, "urbanShare": 0.92, "marryF": 26.2, "marryM": 29.1, "population": 10122800 },
        { "id": "jm", "name": "\u7259\u4E70\u52A0", "region": "americas", "incomeGroup": "mid", "birthWeight": 3, "lifeExp": 72, "infantMort": 16, "gdpRank": 0.39, "eduAccess": 0.84, "healthAccess": 0.6, "currency": "J$", "iso3": "jam", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 13291, "urbanShare": 0.59, "marryF": 33.2, "marryM": 34.8, "population": 2837077 },
        { "id": "jo", "name": "\u7EA6\u65E6", "region": "mideast", "incomeGroup": "mid", "birthWeight": 24, "lifeExp": 78, "infantMort": 12, "gdpRank": 0.37, "eduAccess": 0.92, "healthAccess": 0.68, "currency": "JD", "iso3": "jor", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 12632, "urbanShare": 0.93, "marryF": 24.7, "marryM": 28, "population": 11520684 },
        { "id": "kw", "name": "\u79D1\u5A01\u7279", "region": "mideast", "incomeGroup": "high", "birthWeight": 5, "lifeExp": 85, "infantMort": 7, "gdpRank": 0.75, "eduAccess": 0.9, "healthAccess": 0.86, "currency": "KD", "iso3": "kwt", "eduAccessEst": true, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 56468, "urbanShare": 1, "marryF": 27.5, "marryM": 28.9, "population": 4865298 },
        { "id": "lb", "name": "\u9ECE\u5DF4\u5AE9", "region": "mideast", "incomeGroup": "mid", "birthWeight": 9, "lifeExp": 78, "infantMort": 15, "gdpRank": 0.35, "eduAccess": 0.64, "healthAccess": 0.68, "currency": "L\xA3", "iso3": "lbn", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 11917, "urbanShare": 0.91, "marryF": 28.3, "marryM": 32.3, "population": 5849421 },
        { "id": "lr", "name": "\u5229\u6BD4\u91CC\u4E9A", "region": "africa", "incomeGroup": "low", "birthWeight": 18, "lifeExp": 62, "infantMort": 63, "gdpRank": 0.09, "eduAccess": 0.38, "healthAccess": 0.43, "currency": "L$", "iso3": "lbr", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 1981, "urbanShare": 0.56, "marryF": 22.7, "marryM": 27.2, "population": 5731206 },
        { "id": "ls", "name": "\u83B1\u7D22\u6258", "region": "africa", "incomeGroup": "mid", "birthWeight": 6, "lifeExp": 58, "infantMort": 56, "gdpRank": 0.13, "eduAccess": 0.59, "healthAccess": 0.44, "currency": "L", "iso3": "lso", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 3184, "urbanShare": 0.45, "marryF": 24.1, "marryM": 27.6, "population": 2363325 },
        { "id": "lu", "name": "\u5362\u68EE\u5821", "region": "europe", "incomeGroup": "high", "birthWeight": 1, "lifeExp": 83, "infantMort": 2, "gdpRank": 0.94, "eduAccess": 0.99, "healthAccess": 0.84, "currency": "\u20AC", "iso3": "lux", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 156542, "urbanShare": 0.95, "marryF": 27.8, "marryM": 30.6, "population": 686970 },
        { "id": "mo", "name": "\u4E2D\u56FD\u6FB3\u95E8", "region": "eastAsia", "incomeGroup": "high", "birthWeight": 1, "lifeExp": 83, "infantMort": 30, "gdpRank": 0.93, "eduAccess": 0.95, "healthAccess": 0.84, "currency": "MOP$", "iso3": "mac", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024 }, "gdpPpp": 137031, "urbanShare": 1, "marryF": 27.7, "marryM": 29.5, "population": 685900 },
        { "id": "md", "name": "\u6469\u5C14\u591A\u74E6", "region": "europe", "incomeGroup": "mid", "birthWeight": 2, "lifeExp": 71, "infantMort": 15, "gdpRank": 0.49, "eduAccess": 0.99, "healthAccess": 0.59, "currency": "MDL", "iso3": "mda", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 19996, "urbanShare": 0.44, "marryF": 21.9, "marryM": 25.4, "population": 2360527 },
        { "id": "mk", "name": "\u5317\u9A6C\u5176\u987F", "region": "europe", "incomeGroup": "mid", "birthWeight": 2, "lifeExp": 77, "infantMort": 3, "gdpRank": 0.57, "eduAccess": 0.9, "healthAccess": 0.66, "currency": "\u0434\u0435\u043D", "iso3": "mkd", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 28029, "urbanShare": 0.63, "marryF": 28.1, "marryM": 31.2, "population": 1820909 },
        { "id": "mt", "name": "\u9A6C\u8033\u4ED6", "region": "europe", "incomeGroup": "high", "birthWeight": 1, "lifeExp": 83, "infantMort": 5, "gdpRank": 0.85, "eduAccess": 0.99, "healthAccess": 0.84, "currency": "\u20AC", "iso3": "mlt", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 72210, "urbanShare": 0.96, "marryF": 28.2, "marryM": 31, "population": 579704 },
        { "id": "me", "name": "\u9ED1\u5C71", "region": "europe", "incomeGroup": "mid", "birthWeight": 1, "lifeExp": 78, "infantMort": 2, "gdpRank": 0.63, "eduAccess": 0.94, "healthAccess": 0.68, "currency": "\u20AC", "iso3": "mne", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 35423, "urbanShare": 0.66, "marryF": 26.2, "marryM": 30.7, "population": 623129 },
        { "id": "mq", "name": "\u9A6C\u4E01\u5C3C\u514B", "region": "americas", "incomeGroup": "high", "birthWeight": 1, "lifeExp": 83, "infantMort": 3, "gdpRank": 0.81, "eduAccess": 0.99, "healthAccess": 0.84, "currency": "\u20AC", "iso3": "mtq", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiProxy": "FRA", "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 63975, "urbanShare": 0.79, "marryF": 33.3, "marryM": 35.6, "population": 11520487 },
        { "id": "mu", "name": "\u6BDB\u91CC\u6C42\u65AF", "region": "africa", "incomeGroup": "mid", "birthWeight": 1, "lifeExp": 74, "infantMort": 14, "gdpRank": 0.61, "eduAccess": 0.91, "healthAccess": 0.63, "currency": "Rs", "iso3": "mus", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 33667, "urbanShare": 0.39, "marryF": 22.6, "marryM": 28.5, "population": 1243741 },
        { "id": "mw", "name": "\u9A6C\u62C9\u7EF4", "region": "africa", "incomeGroup": "low", "birthWeight": 69, "lifeExp": 68, "infantMort": 38, "gdpRank": 0.07, "eduAccess": 0.37, "healthAccess": 0.51, "currency": "MK", "iso3": "mwi", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 1899, "urbanShare": 0.18, "marryF": 19.6, "marryM": 23.9, "population": 22216120 },
        { "id": "om", "name": "\u963F\u66FC", "region": "mideast", "incomeGroup": "high", "birthWeight": 9, "lifeExp": 80, "infantMort": 8, "gdpRank": 0.66, "eduAccess": 0.95, "healthAccess": 0.8, "currency": "OMR", "iso3": "omn", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 42295, "urbanShare": 0.79, "marryF": 24.8, "marryM": 28.1, "population": 5494691 },
        { "id": "pr", "name": "\u6CE2\u591A\u9ECE\u5404", "region": "americas", "incomeGroup": "high", "birthWeight": 2, "lifeExp": 82, "infantMort": 30, "gdpRank": 0.73, "eduAccess": 0.81, "healthAccess": 0.82, "currency": "$", "iso3": "pri", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024 }, "gdpPpp": 52196, "urbanShare": 0.94, "marryF": 24.1, "marryM": 26.2, "population": 3184835 },
        { "id": "kp", "name": "\u671D\u9C9C", "region": "eastAsia", "incomeGroup": "low", "birthWeight": 34, "lifeExp": 74, "infantMort": 13, "gdpRank": 0.15, "eduAccess": 0.52, "healthAccess": 0.58, "currency": "\u20A9", "iso3": "prk", "eduAccessEst": true, "healthAccessEst": true, "gdpRankEst": true, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "urbanShare": 0.64, "marryF": 25.5, "marryM": 29, "population": 26571036 },
        { "id": "ps", "name": "\u5DF4\u52D2\u65AF\u5766", "region": "mideast", "incomeGroup": "mid", "birthWeight": 14, "lifeExp": 69, "infantMort": 17, "gdpRank": 0.22, "eduAccess": 0.89, "healthAccess": 0.57, "currency": "\u20AA", "iso3": "pse", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 5e3, "urbanShare": 0.87, "marryF": 24.2, "marryM": 27.9, "population": 5413596 },
        { "id": "qa", "name": "\u5361\u5854\u5C14", "region": "mideast", "incomeGroup": "high", "birthWeight": 3, "lifeExp": 83, "infantMort": 5, "gdpRank": 0.93, "eduAccess": 0.99, "healthAccess": 0.84, "currency": "QR", "iso3": "qat", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 128883, "urbanShare": 0.99, "marryF": 25.4, "marryM": 27.3, "population": 2972215 },
        { "id": "re", "name": "\u7559\u5C3C\u65FA", "region": "africa", "incomeGroup": "high", "birthWeight": 1, "lifeExp": 83, "infantMort": 3, "gdpRank": 0.82, "eduAccess": 0.99, "healthAccess": 0.84, "currency": "\u20AC", "iso3": "reu", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiProxy": "FRA", "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 63975, "urbanShare": 0.79, "marryF": 31, "marryM": 33.2, "population": 15099727 },
        { "id": "rw", "name": "\u5362\u65FA\u8FBE", "region": "africa", "incomeGroup": "low", "birthWeight": 41, "lifeExp": 68, "infantMort": 29, "gdpRank": 0.17, "eduAccess": 0.49, "healthAccess": 0.51, "currency": "FRw", "iso3": "rwa", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 4164, "urbanShare": 0.31, "marryF": 24.4, "marryM": 26.6, "population": 14569341 },
        { "id": "sl", "name": "\u585E\u62C9\u5229\u6602", "region": "africa", "incomeGroup": "low", "birthWeight": 27, "lifeExp": 62, "infantMort": 55, "gdpRank": 0.16, "eduAccess": 0.87, "healthAccess": 0.43, "currency": "Le", "iso3": "sle", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 3717, "urbanShare": 0.46, "marryF": 20.5, "marryM": 26.2, "population": 8819794 },
        { "id": "sr", "name": "\u82CF\u91CC\u5357", "region": "americas", "incomeGroup": "mid", "birthWeight": 1, "lifeExp": 74, "infantMort": 15, "gdpRank": 0.53, "eduAccess": 0.76, "healthAccess": 0.63, "currency": "SRD", "iso3": "sur", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 22652, "urbanShare": 0.66, "marryF": 28.8, "marryM": 31.8, "population": 639850 },
        { "id": "sz", "name": "\u65AF\u5A01\u58EB\u5170", "region": "africa", "incomeGroup": "mid", "birthWeight": 3, "lifeExp": 64, "infantMort": 42, "gdpRank": 0.36, "eduAccess": 0.72, "healthAccess": 0.51, "currency": "L", "iso3": "swz", "eduAccessEst": true, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 12529, "urbanShare": 0.27, "marryF": 26.5, "marryM": 30.5, "population": 1256174 },
        { "id": "sy", "name": "\u53D9\u5229\u4E9A", "region": "mideast", "incomeGroup": "low", "birthWeight": 59, "lifeExp": 73, "infantMort": 18, "gdpRank": 0.2, "eduAccess": 0.39, "healthAccess": 0.57, "currency": "\xA3S", "iso3": "syr", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 4905, "urbanShare": 0.72, "marryF": 25.4, "marryM": 29.3, "population": 25620427 },
        { "id": "tg", "name": "\u591A\u54E5", "region": "africa", "incomeGroup": "mid", "birthWeight": 28, "lifeExp": 63, "infantMort": 35, "gdpRank": 0.17, "eduAccess": 0.63, "healthAccess": 0.5, "currency": "FCFA", "iso3": "tgo", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 4079, "urbanShare": 0.44, "marryF": 21.3, "marryM": 27, "population": 8591626 },
        { "id": "tl", "name": "\u4E1C\u5E1D\u6C76", "region": "southEastAsia", "incomeGroup": "mid", "birthWeight": 3, "lifeExp": 68, "infantMort": 35, "gdpRank": 0.19, "eduAccess": 0.85, "healthAccess": 0.56, "currency": "$", "iso3": "tls", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 4809, "urbanShare": 0.29, "marryF": 23.1, "marryM": 26.9, "population": 1418517 },
        { "id": "tt", "name": "\u7279\u7ACB\u5C3C\u8FBE\u548C\u591A\u5DF4\u54E5", "region": "americas", "incomeGroup": "high", "birthWeight": 1, "lifeExp": 74, "infantMort": 17, "gdpRank": 0.64, "eduAccess": 0.96, "healthAccess": 0.73, "currency": "TT$", "iso3": "tto", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 37121, "urbanShare": 0.54, "marryF": 28.1, "marryM": 31.4, "population": 1367764 },
        { "id": "xk", "name": "\u79D1\u7D22\u6C83", "region": "europe", "incomeGroup": "mid", "birthWeight": 2, "lifeExp": 78, "infantMort": 8, "gdpRank": 0.48, "eduAccess": 0.72, "healthAccess": 0.68, "currency": "\u20AC", "iso3": "xkx", "eduAccessEst": true, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 19263, "urbanShare": 0.51, "marryF": 28.1, "marryM": 31.2, "population": 1576876 },
        { "id": "za", "name": "\u5357\u975E", "region": "africa", "incomeGroup": "mid", "birthWeight": 120, "lifeExp": 66, "infantMort": 24, "gdpRank": 0.42, "eduAccess": 0.99, "healthAccess": 0.53, "currency": "R", "iso3": "zaf", "eduAccessEst": false, "healthAccessEst": true, "gdpRankEst": false, "wdiYears": { "lifeExp": 2024, "infantMort": 2024 }, "gdpPpp": 15906, "urbanShare": 0.64, "marryF": 30.6, "marryM": 33, "population": 64747319 },
        { "id": "bn", "name": "\u6587\u83B1", "region": "southEastAsia", "incomeGroup": "high", "birthWeight": 1, "lifeExp": 77, "infantMort": 9, "gdpRank": 0.85, "eduAccess": 0.94, "healthAccess": 0.9, "currency": "B$", "iso3": "brn", "eduAccessEst": false, "healthAccessEst": false, "gdpRankEst": false, "marryF": 25, "marryM": 28.4, "population": 466330 }
      ];
      const data = rows;
      if (typeof module !== "undefined" && module.exports) module.exports = data;
      else root.L2_COUNTRIES = data;
    })(typeof window !== "undefined" ? window : globalThis);
  }
});

// ../home/hatch/workspace/life2-v9/js/data-events.js
var require_data_events = __commonJS({
  "../home/hatch/workspace/life2-v9/js/data-events.js"(exports, module) {
    (function(root) {
      const stories = {
        childhood: [
          ["{name}\u5728\u6C34\u6C9F\u8FB9\u635E\u8D77\u4E00\u53EA\u6E7F\u900F\u7684\u7EB8\u8239\uFF0C\u53D1\u73B0\u8239\u5E95\u5199\u7740\u90BB\u5C45\u5B69\u5B50\u7684\u540D\u5B57\u3002", "\u667E\u5E72\u7EB8\u8239\u9001\u56DE\u53BB", "\u628A\u7EB8\u8239\u653E\u56DE\u6C34\u91CC"],
          ["\u9662\u91CC\u7684\u67FF\u5B50\u719F\u4E86\uFF0C\u6700\u9AD8\u7684\u90A3\u9897\u88AB\u9E1F\u5544\u51FA\u4E86\u4E00\u4E2A\u6D1E\u3002", "\u642C\u5C0F\u51F3\u6458\u4F4E\u5904\u7684\u679C\u5B50", "\u7559\u4E00\u9897\u7ED9\u9E1F\u5403"],
          ["{name}\u628A\u65B0\u8721\u7B14\u501F\u7ED9\u540C\u684C\uFF0C\u62FF\u56DE\u6765\u65F6\u84DD\u8272\u5DF2\u7ECF\u65AD\u6210\u4E24\u622A\u3002", "\u548C\u540C\u684C\u4E00\u8D77\u524A\u5E73\u65AD\u53E3", "\u8BF7\u540C\u684C\u4E0B\u6B21\u5148\u95EE\u4E00\u58F0"],
          ["\u505C\u7535\u7684\u665A\u4E0A\uFF0C\u5BB6\u4EBA\u56F4\u7740\u8721\u70DB\u8BB2\u6545\u4E8B\uFF0C\u7A97\u5916\u4F20\u6765\u96E8\u6253\u94C1\u76AE\u7684\u58F0\u97F3\u3002", "\u8BB2\u81EA\u5DF1\u7F16\u7684\u602A\u517D\u6545\u4E8B", "\u9760\u5728\u5BB6\u4EBA\u8EAB\u8FB9\u542C"],
          ["\u7B2C\u4E00\u6B21\u72EC\u81EA\u53BB\u4E70\u76D0\uFF0C\u96F6\u94B1\u5728\u53E3\u888B\u91CC\u53EE\u5F53\u54CD\uFF0C\u5E97\u5458\u5374\u95EE\u8981\u7EC6\u76D0\u8FD8\u662F\u7C97\u76D0\u3002", "\u56DE\u5BB6\u95EE\u6E05\u695A\u518D\u6765", "\u8BF7\u5E97\u5458\u63A8\u8350\u505A\u996D\u7528\u7684\u76D0"],
          ["\u5C0F\u4F19\u4F34\u7684\u98CE\u7B5D\u5361\u5728\u6811\u68A2\uFF0C\u7EBF\u8F74\u8FD8\u5728\u5730\u4E0A\u8F6C\u3002", "\u627E\u5927\u4EBA\u501F\u957F\u7AF9\u7AFF", "\u966A\u4F19\u4F34\u505A\u4E00\u53EA\u65B0\u98CE\u7B5D"],
          ["{name}\u5728\u6C99\u5751\u91CC\u6316\u5230\u4E00\u679A\u751F\u9508\u7684\u94A5\u5319\uFF0C\u51B3\u5B9A\u7ED9\u5B83\u7F16\u4E00\u4E2A\u6765\u5386\u3002", "\u753B\u51FA\u94A5\u5319\u6253\u5F00\u7684\u57CE\u5821", "\u62FF\u7ED9\u7237\u7237\u8FA8\u8BA4"],
          ["\u90BB\u5C45\u5BB6\u7684\u5C0F\u72D7\u8FFD\u7740\u7403\u8DD1\u8FDB\u83DC\u5730\uFF0C\u8E29\u5012\u4E86\u4E00\u6392\u521A\u53D1\u82BD\u7684\u8C46\u82D7\u3002", "\u5E2E\u90BB\u5C45\u6276\u8D77\u8C46\u82D7", "\u5148\u628A\u5C0F\u72D7\u5E26\u51FA\u83DC\u5730"],
          ["\u751F\u65E5\u90A3\u5929\uFF0C\u86CB\u7CD5\u4E0A\u7684\u5976\u6CB9\u88AB\u6324\u6B6A\u4E86\uFF0C\u5BB6\u4EBA\u4ECD\u8BA4\u771F\u5730\u5531\u5B8C\u4E86\u6B4C\u3002", "\u628A\u6B6A\u6389\u7684\u82B1\u5206\u7ED9\u5927\u5BB6", "\u8BB8\u613F\u540E\u81EA\u5DF1\u5207\u7B2C\u4E00\u5200"],
          ["\u5E7C\u513F\u56ED\u5348\u7761\u65F6\uFF0C\u9694\u58C1\u5E8A\u7684\u5B69\u5B50\u60F3\u5BB6\uFF0C\u6084\u6084\u628A\u8138\u57CB\u8FDB\u88AB\u5B50\u3002", "\u628A\u81EA\u5DF1\u7684\u5E03\u5154\u501F\u7ED9\u5BF9\u65B9", "\u8BF7\u8001\u5E08\u8FC7\u6765\u966A\u4F34"],
          ["{name}\u7B2C\u4E00\u6B21\u770B\u89C1\u8749\u8715\uFF0C\u8BEF\u4EE5\u4E3A\u6811\u76AE\u4E0A\u505C\u7740\u4E00\u53EA\u900F\u660E\u7684\u866B\u3002", "\u5E26\u7740\u653E\u5927\u955C\u4ED4\u7EC6\u770B", "\u628A\u53D1\u73B0\u6307\u7ED9\u73A9\u4F34\u770B"],
          ["\u51B0\u7BB1\u95E8\u4E0A\u8D34\u7740\u4E00\u5F20\u6B6A\u6B6A\u626D\u626D\u7684\u5168\u5BB6\u798F\uFF0C\u753B\u4E2D\u7684\u6BCF\u4E2A\u4EBA\u90FD\u6709\u516D\u6839\u624B\u6307\u3002", "\u7ED9\u753B\u6DFB\u4E0A\u5BB6\u91CC\u7684\u732B", "\u5728\u80CC\u9762\u5199\u4E0B\u753B\u753B\u7684\u65E5\u671F"],
          ["\u978B\u5E26\u603B\u662F\u5728\u8DD1\u6B65\u65F6\u6563\u5F00\uFF0C{name}\u5728\u95E8\u53E3\u8E72\u4E86\u5F88\u4E45\u7EC3\u4E60\u6253\u7ED3\u3002", "\u8BF7\u5BB6\u4EBA\u6162\u6162\u793A\u8303", "\u81EA\u5DF1\u53CD\u590D\u7EC3\u5230\u7CFB\u7D27"],
          ["\u516C\u56ED\u7684\u8DF7\u8DF7\u677F\u53E6\u4E00\u7AEF\u7A7A\u7740\uFF0C\u4E00\u4E2A\u964C\u751F\u5B69\u5B50\u7AD9\u5728\u65C1\u8FB9\u72B9\u8C6B\u3002", "\u9080\u8BF7\u5BF9\u65B9\u4E00\u8D77\u73A9", "\u5148\u8BA9\u5BF9\u65B9\u5750\u4E0A\u53BB"],
          ["\u521A\u5806\u597D\u7684\u96EA\u4EBA\u88AB\u592A\u9633\u6652\u6B6A\u4E86\u9F3B\u5B50\uFF0C\u80E1\u841D\u535C\u6EDA\u8FDB\u96EA\u5806\u3002", "\u7ED9\u96EA\u4EBA\u6362\u4E00\u7247\u6811\u53F6\u9F3B\u5B50", "\u628A\u96EA\u4EBA\u62CD\u8FDB\u7167\u7247"],
          ["\u5BB6\u91CC\u7684\u65E7\u6536\u97F3\u673A\u53D1\u51FA\u6C99\u6C99\u58F0\uFF0C{name}\u8F6C\u52A8\u65CB\u94AE\uFF0C\u7A81\u7136\u542C\u89C1\u4E00\u6BB5\u620F\u66F2\u3002"],
          ["\u7B2C\u4E00\u6B21\u6362\u7259\u65F6\uFF0C{name}\u628A\u6389\u4E0B\u7684\u7259\u9F7F\u653E\u8FDB\u706B\u67F4\u76D2\uFF0C\u7761\u524D\u53C8\u62FF\u51FA\u6765\u770B\u4E86\u4E00\u904D\u3002"],
          ["\u5DF7\u53E3\u9762\u5305\u5E97\u6E05\u6668\u98D8\u51FA\u9999\u5473\uFF0C{name}\u8DB4\u5728\u73BB\u7483\u4E0A\u770B\u5E08\u5085\u7ED9\u9762\u56E2\u5212\u53E3\u3002"],
          ["\u96E8\u5929\u4E0D\u80FD\u51FA\u95E8\uFF0C\u51E0\u4E2A\u5B69\u5B50\u7528\u6905\u5B50\u548C\u5E8A\u5355\u642D\u8D77\u4E00\u5EA7\u6447\u6447\u6643\u6643\u7684\u5E10\u7BF7\u3002"],
          ["\u5BB6\u4EBA\u91CF\u8EAB\u9AD8\u65F6\u5728\u95E8\u6846\u753B\u4E0B\u4E00\u9053\u7EBF\uFF0C\u53BB\u5E74\u90A3\u9053\u5DF2\u7ECF\u88AB\u80A9\u8180\u6321\u4F4F\u3002"],
          ["{name}\u628A\u6361\u6765\u7684\u77F3\u5934\u6309\u989C\u8272\u6392\u6210\u4E00\u5217\uFF0C\u53D1\u73B0\u6CA1\u6709\u4E24\u5757\u82B1\u7EB9\u5B8C\u5168\u76F8\u540C\u3002"],
          ["\u53BB\u4EB2\u621A\u5BB6\u8FC7\u591C\uFF0C\u964C\u751F\u7684\u949F\u6BCF\u5C0F\u65F6\u54CD\u4E00\u6B21\uFF0C{name}\u6570\u5230\u7B2C\u4E09\u58F0\u624D\u7761\u7740\u3002"],
          ["\u5B66\u6821\u6625\u6E38\u56DE\u6765\uFF0C\u53E3\u888B\u91CC\u591A\u4E86\u51E0\u7247\u538B\u76B1\u7684\u53F6\u5B50\u548C\u534A\u5757\u6CA1\u6709\u5403\u5B8C\u7684\u997C\u5E72\u3002"],
          ["{name}\u7B2C\u4E00\u6B21\u5728\u6CF3\u6C60\u677E\u5F00\u6276\u624B\uFF0C\u6251\u817E\u51E0\u4E0B\u540E\u545B\u4E86\u6C34\uFF0C\u53C8\u6293\u4F4F\u4E86\u6C60\u8FB9\u3002"],
          ["\u642C\u5BB6\u65F6\uFF0C\u4E00\u53EA\u6389\u4E86\u773C\u775B\u7684\u5E03\u718A\u4ECE\u7BB1\u5E95\u9732\u51FA\u6765\uFF0C\u8EAB\u4E0A\u8FD8\u6709\u65E7\u5BB6\u7684\u5473\u9053\u3002"]
        ],
        education: [
          ["\u5B9E\u9A8C\u8BFE\u7684\u8C46\u82D7\u4E00\u591C\u5012\u4F0F\uFF0C{name}\u53D1\u73B0\u7A97\u8FB9\u7684\u76C6\u571F\u5DF2\u7ECF\u5E72\u900F\u3002", "\u8BB0\u5F55\u6D47\u6C34\u9891\u7387\u91CD\u65B0\u57F9\u80B2", "\u8BF7\u7EC4\u5458\u4E00\u8D77\u68C0\u67E5\u5149\u7167"],
          ["\u4F5C\u6587\u88AB\u8001\u5E08\u5708\u51FA\u4E00\u6BB5\uFF0C\u65C1\u8FB9\u5199\u7740\uFF1A\u8FD9\u91CC\u6709\u4F60\u81EA\u5DF1\u7684\u58F0\u97F3\u3002", "\u628A\u8FD9\u6BB5\u6269\u5199\u6210\u6545\u4E8B", "\u53BB\u95EE\u8001\u5E08\u54EA\u4E9B\u7EC6\u8282\u6253\u52A8\u4E86\u4EBA"],
          ["\u5C0F\u7EC4\u62A5\u544A\u524D\uFF0C\u8D1F\u8D23\u753B\u56FE\u7684\u540C\u5B66\u751F\u75C5\uFF0C\u56FE\u8868\u8FD8\u6563\u843D\u5728\u4E0D\u540C\u6587\u4EF6\u91CC\u3002", "\u63A5\u624B\u6574\u7406\u56FE\u8868", "\u8C03\u6574\u5206\u5DE5\u5E76\u7F29\u77ED\u62A5\u544A"],
          ["\u6570\u5B66\u9898\u7B97\u51FA\u4E24\u4E2A\u7B54\u6848\uFF0C\u6807\u51C6\u7B54\u6848\u5374\u53EA\u5217\u4E86\u4E00\u4E2A\u3002", "\u5E26\u7740\u63A8\u5BFC\u8FC7\u7A0B\u5411\u8001\u5E08\u8BF7\u6559", "\u548C\u540C\u684C\u9010\u6B65\u6838\u5BF9\u6761\u4EF6"],
          ["\u56FE\u4E66\u9986\u7684\u501F\u9605\u5361\u4E0A\u53EA\u5269\u6700\u540E\u4E00\u4E2A\u7A7A\u683C\uFF0C{name}\u540C\u65F6\u770B\u4E2D\u4E86\u8BD7\u96C6\u548C\u5929\u6587\u4E66\u3002", "\u501F\u8D70\u5E26\u661F\u56FE\u7684\u5929\u6587\u4E66", "\u628A\u8BD7\u96C6\u5E26\u56DE\u5BB6\u8BFB"],
          ["\u5B66\u6821\u8FA9\u8BBA\u8D5B\u62BD\u5230\u4E0D\u8BA4\u540C\u7684\u4E00\u65B9\uFF0C\u961F\u53CB\u6B63\u5728\u5BFB\u627E\u53EF\u9760\u7684\u8BBA\u636E\u3002", "\u67E5\u627E\u53CD\u65B9\u7814\u7A76\u8D44\u6599", "\u8D1F\u8D23\u5411\u5BF9\u624B\u63D0\u95EE"],
          ["\u5916\u8BED\u8BFE\u4E0A\uFF0C{name}\u5FF5\u9519\u4E86\u4E00\u4E2A\u5355\u8BCD\uFF0C\u540E\u6392\u4F20\u6765\u7B11\u58F0\u3002", "\u8BF7\u8001\u5E08\u7EA0\u6B63\u53D1\u97F3", "\u8BFE\u540E\u548C\u540C\u5B66\u7EC3\u4E60\u5BF9\u8BDD"],
          ["\u671F\u672B\u590D\u4E60\u65F6\uFF0C\u670B\u53CB\u9012\u6765\u4E00\u4EFD\u6765\u8DEF\u4E0D\u660E\u7684\u6240\u8C13\u8003\u9898\u3002", "\u62D2\u7EDD\u5E76\u6574\u7406\u81EA\u5DF1\u7684\u7B14\u8BB0", "\u63D0\u9192\u670B\u53CB\u522B\u4F9D\u8D56\u8FD9\u4EFD\u9898"],
          ["\u5956\u5B66\u91D1\u7533\u8BF7\u9700\u8981\u4E00\u5C01\u63A8\u8350\u4FE1\uFF0C\u622A\u6B62\u65E5\u671F\u5C31\u5728\u4E0B\u5468\u3002", "\u5411\u719F\u6089\u4F5C\u54C1\u7684\u8001\u5E08\u5F00\u53E3", "\u5148\u6574\u7406\u9879\u76EE\u6750\u6599\u518D\u63D0\u51FA\u8BF7\u6C42"],
          ["\u5B9E\u4E60\u9762\u8BD5\u5B89\u6392\u5728\u6BD5\u4E1A\u4F5C\u54C1\u5C55\u5F53\u5929\uFF0C\u4E24\u8FB9\u90FD\u9700\u8981\u63D0\u524D\u51C6\u5907\u3002", "\u534F\u8C03\u9762\u8BD5\u65F6\u95F4", "\u8BF7\u540C\u5B66\u4EE3\u4E3A\u5E03\u7F6E\u5C55\u4F4D"],
          ["\u73ED\u7EA7\u6295\u7968\u51B3\u5B9A\u65C5\u884C\u76EE\u7684\u5730\uFF0C\u504F\u8FDC\u5C71\u6751\u7684\u4EA4\u901A\u8D39\u7528\u8D85\u51FA\u4E86\u90E8\u5206\u540C\u5B66\u7684\u9884\u7B97\u3002", "\u63D0\u8BAE\u9009\u4EA4\u901A\u4FBF\u5229\u7684\u5730\u70B9", "\u7EC4\u7EC7\u8BA8\u8BBA\u8865\u8D34\u4EA4\u901A\u8D39"],
          ["\u5B9E\u9A8C\u62A5\u544A\u91CC\u7684\u6570\u636E\u548C\u9884\u671F\u76F8\u53CD\uFF0C\u7EC4\u5458\u5EFA\u8BAE\u5220\u6389\u90A3\u6B21\u6D4B\u91CF\u3002", "\u4FDD\u7559\u6570\u636E\u5E76\u8BF4\u660E\u8BEF\u5DEE", "\u91CD\u65B0\u6D4B\u91CF\u5E76\u8BB0\u5F55\u5168\u8FC7\u7A0B"],
          ["\u4E00\u95E8\u9009\u4FEE\u8BFE\u4F5C\u4E1A\u8981\u6C42\u91C7\u8BBF\u964C\u751F\u4EBA\uFF0C{name}\u5728\u5F55\u97F3\u7B14\u524D\u7D27\u5F20\u5F97\u5FD8\u4E86\u5F00\u573A\u767D\u3002", "\u5148\u4ECB\u7ECD\u91C7\u8BBF\u76EE\u7684\u518D\u5F00\u59CB", "\u628A\u95EE\u9898\u5199\u5728\u5361\u7247\u4E0A"],
          ["\u6BD5\u4E1A\u5178\u793C\u524D\uFF0C\u8001\u5E08\u628A\u51E0\u5E74\u524D\u6279\u6539\u8FC7\u7684\u4F5C\u4E1A\u8FD8\u7ED9{name}\uFF0C\u7EA2\u7B14\u6279\u6CE8\u5DF2\u7ECF\u892A\u8272\u3002", "\u5199\u4E00\u5C01\u611F\u8C22\u4FE1", "\u7EA6\u8001\u5E08\u804A\u804A\u672A\u6765\u7684\u6253\u7B97"],
          ["\u8003\u8BD5\u5931\u5229\u540E\uFF0C{name}\u53D1\u73B0\u4E00\u76F4\u80CC\u719F\u7684\u516C\u5F0F\u5728\u5B9E\u9645\u9898\u76EE\u91CC\u4E0D\u4F1A\u4F7F\u7528\u3002", "\u4ECE\u9519\u9898\u8FFD\u6EAF\u6982\u5FF5", "\u627E\u540C\u5B66\u4E92\u76F8\u8BB2\u89E3\u9898\u76EE"],
          ["\u8BFE\u95F4\u8D70\u5ECA\u7684\u516C\u544A\u680F\u8D34\u51FA\u4EA4\u6362\u751F\u7533\u8BF7\uFF0C\u6761\u4EF6\u91CC\u6709\u4E00\u9879\u8BED\u8A00\u8003\u8BD5\u3002"],
          ["\u6559\u5BA4\u6700\u540E\u4E00\u6392\u7684\u7A97\u6237\u5173\u4E0D\u4E25\uFF0C\u51AC\u5929\u4E0A\u8BFE\u65F6\u8349\u7A3F\u7EB8\u603B\u88AB\u98CE\u5439\u52A8\u3002"],
          ["\u793E\u56E2\u62DB\u65B0\u65F6\uFF0C{name}\u5728\u6444\u5F71\u644A\u4F4D\u8BD5\u7740\u7ED9\u964C\u751F\u4EBA\u62CD\u4E86\u4E00\u5F20\u8096\u50CF\u3002"],
          ["\u5BFC\u5E08\u5728\u8BBA\u6587\u521D\u7A3F\u4E0A\u5199\u6EE1\u95EE\u9898\uFF0C\u5374\u7279\u610F\u7559\u4E0B\u4E86\u4E00\u4E2A\u503C\u5F97\u7EE7\u7EED\u8FFD\u95EE\u7684\u5047\u8BBE\u3002"],
          ["\u804C\u4E1A\u57F9\u8BAD\u7684\u7B2C\u4E00\u5929\uFF0C\u8BB2\u5E08\u8BA9\u6BCF\u4E2A\u4EBA\u8BF4\u51FA\u81EA\u5DF1\u6700\u60F3\u89E3\u51B3\u7684\u5B9E\u9645\u96BE\u9898\u3002"],
          ["\u6821\u56ED\u7535\u53F0\u6DF1\u591C\u64AD\u653E\u70B9\u6B4C\u7559\u8A00\uFF0C{name}\u542C\u89C1\u5BA4\u53CB\u719F\u6089\u7684\u58F0\u97F3\u3002"],
          ["\u6BD5\u4E1A\u5408\u5F71\u524D\u6709\u4EBA\u627E\u4E0D\u5230\u5B66\u4F4D\u5E3D\uFF0C\u5168\u73ED\u5728\u793C\u5802\u5EA7\u6905\u4E0B\u7FFB\u4E86\u534A\u5929\u3002"],
          ["\u8865\u4E60\u73ED\u91CC\uFF0C\u5E74\u7EAA\u6700\u5C0F\u7684\u540C\u5B66\u4E3B\u52A8\u6559\u5927\u5BB6\u4F7F\u7528\u65B0\u8F6F\u4EF6\u7684\u5FEB\u6377\u952E\u3002"],
          ["{name}\u5728\u65E7\u8BFE\u672C\u91CC\u53D1\u73B0\u4E00\u5F20\u591A\u5E74\u524D\u5199\u7684\u8BFE\u7A0B\u8868\uFF0C\u5468\u4E09\u4E0B\u5348\u66FE\u7ECF\u7A7A\u7740\u3002"],
          ["\u516C\u5F00\u8BFE\u7684\u63D0\u95EE\u73AF\u8282\uFF0C\u4E00\u4F4D\u542C\u4F17\u63D0\u51FA\u7684\u95EE\u9898\u6539\u53D8\u4E86{name}\u5BF9\u8BFE\u9898\u7684\u7406\u89E3\u3002"]
        ],
        career: [
          ["\u5BA2\u6237\u8981\u6C42\u4ECA\u665A\u4EA4\u4ED8\u65B9\u6848\uFF0C\u4F46\u9700\u6C42\u6E05\u5355\u91CC\u8FD8\u6709\u4E09\u9879\u4E92\u76F8\u77DB\u76FE\u3002", "\u7EA6\u5BA2\u6237\u786E\u8BA4\u4F18\u5148\u7EA7", "\u5148\u4EA4\u4ED8\u53EF\u9A8C\u8BC1\u7684\u539F\u578B"],
          ["\u65B0\u540C\u4E8B\u4E0D\u6562\u5728\u4F1A\u4E0A\u53D1\u8A00\uFF0C\u6563\u4F1A\u540E\u6307\u51FA\u4E86\u9884\u7B97\u8868\u4E2D\u7684\u4E00\u5904\u91CD\u590D\u8BA1\u7B97\u3002", "\u9080\u8BF7\u540C\u4E8B\u5728\u4E0B\u6B21\u4F1A\u4E0A\u8BF4\u660E", "\u4E00\u8D77\u6838\u5BF9\u5E76\u63D0\u4EA4\u4FEE\u6B63"],
          ["\u4E3B\u7BA1\u8BA9{name}\u63A5\u624B\u4E00\u4E2A\u5EF6\u671F\u9879\u76EE\uFF0C\u524D\u4EFB\u53EA\u7559\u4E0B\u4E00\u4EFD\u4E0D\u5B8C\u6574\u7684\u4EA4\u63A5\u8868\u3002", "\u5148\u76D8\u70B9\u98CE\u9669\u548C\u8D1F\u8D23\u4EBA", "\u8054\u7CFB\u524D\u4EFB\u8865\u9F50\u5173\u952E\u8BB0\u5F55"],
          ["\u4E00\u5BB6\u5C0F\u516C\u53F8\u63D0\u4F9B\u66F4\u6709\u6311\u6218\u7684\u5C97\u4F4D\uFF0C\u85AA\u6C34\u5374\u6BD4\u73B0\u5728\u4F4E\u3002", "\u8BE2\u95EE\u6210\u957F\u8DEF\u5F84\u548C\u671F\u6743\u6761\u6B3E", "\u7559\u5728\u539F\u5C97\u4F4D\u4E89\u53D6\u65B0\u9879\u76EE"],
          ["\u4F1A\u8BAE\u4E0A\u6709\u4EBA\u628A\u56E2\u961F\u6210\u679C\u5F52\u5230\u81EA\u5DF1\u540D\u4E0B\uFF0C\u5236\u4F5C\u6570\u636E\u7684\u540C\u4E8B\u4E00\u76F4\u6CA1\u6709\u51FA\u58F0\u3002", "\u8865\u5145\u8BF4\u660E\u5404\u4EBA\u7684\u8D21\u732E", "\u4F1A\u540E\u548C\u540C\u4E8B\u5546\u91CF\u5982\u4F55\u7F72\u540D"],
          ["\u8BBE\u5907\u6545\u969C\u4F7F\u751F\u4EA7\u7EBF\u505C\u6446\uFF0C\u7EF4\u4FEE\u4EBA\u5458\u8BF4\u96F6\u4EF6\u6700\u5FEB\u660E\u5929\u624D\u80FD\u5230\u3002", "\u5B89\u6392\u5B89\u5168\u68C0\u67E5\u548C\u4E34\u65F6\u5206\u5DE5", "\u8054\u7CFB\u4F9B\u5E94\u5546\u5BFB\u627E\u66FF\u4EE3\u96F6\u4EF6"],
          ["\u6C42\u804C\u9762\u8BD5\u5B98\u95EE\u8D77\u7B80\u5386\u4E0A\u7684\u7A7A\u6863\uFF0C{name}\u66FE\u5728\u90A3\u6BB5\u65F6\u95F4\u7167\u987E\u5BB6\u4EBA\u3002", "\u5766\u8BDA\u8BF4\u660E\u7167\u62A4\u7ECF\u5386", "\u91CD\u70B9\u4ECB\u7ECD\u671F\u95F4\u5B66\u4E60\u7684\u6280\u80FD"],
          ["\u4E00\u4EFD\u5408\u540C\u4E2D\u7684\u4ED8\u6B3E\u8282\u70B9\u6A21\u7CCA\uFF0C\u5408\u4F5C\u65B9\u50AC\u7740\u5F53\u5929\u7B7E\u5B57\u3002", "\u8BF7\u6CD5\u52A1\u6838\u5BF9\u4ED8\u6B3E\u6761\u6B3E", "\u4E0E\u5BF9\u65B9\u91CD\u65B0\u7EA6\u5B9A\u4E66\u9762\u8282\u70B9"],
          ["\u5E74\u5EA6\u8003\u6838\u7ED9\u4E86\u4E0D\u9519\u7684\u8BC4\u4EF7\uFF0C\u8C03\u85AA\u5E45\u5EA6\u5374\u8FDC\u4F4E\u4E8E\u627F\u62C5\u7684\u65B0\u804C\u8D23\u3002", "\u51C6\u5907\u4E1A\u7EE9\u8BC1\u636E\u5546\u8C08\u85AA\u8D44", "\u8BE2\u95EE\u664B\u5347\u7684\u660E\u786E\u6807\u51C6"],
          ["\u5DE5\u4F5C\u7FA4\u6DF1\u591C\u4E0D\u65AD\u6536\u5230\u6D88\u606F\uFF0C\u56E2\u961F\u6210\u5458\u5F00\u59CB\u9ED8\u8BA4\u5468\u672B\u4E5F\u8981\u5373\u65F6\u56DE\u590D\u3002", "\u63D0\u51FA\u8F6E\u503C\u548C\u54CD\u5E94\u65F6\u6BB5", "\u5728\u65E5\u5386\u4E0A\u6807\u51FA\u4F11\u606F\u65F6\u95F4"],
          ["\u8001\u5BA2\u6237\u63D0\u51FA\u7ED5\u8FC7\u8D28\u68C0\u76F4\u63A5\u53D1\u8D27\uFF0C\u5E76\u627F\u8BFA\u4E0B\u5B63\u5EA6\u589E\u52A0\u8BA2\u5355\u3002", "\u575A\u6301\u5B8C\u6210\u5FC5\u8981\u8D28\u68C0", "\u89E3\u91CA\u5EF6\u8FDF\u5E76\u63D0\u4F9B\u8865\u6551\u65F6\u95F4\u8868"],
          ["\u7B2C\u4E00\u6B21\u5E26\u65B0\u4EBA\u65F6\uFF0C{name}\u53D1\u73B0\u81EA\u5DF1\u719F\u6089\u7684\u6D41\u7A0B\u6CA1\u6709\u4EFB\u4F55\u4E66\u9762\u8BF4\u660E\u3002", "\u548C\u65B0\u4EBA\u4E00\u8D77\u7F16\u5199\u64CD\u4F5C\u6E05\u5355", "\u5B89\u6392\u4E00\u6B21\u5B8C\u6574\u7684\u73B0\u573A\u6F14\u793A"],
          ["\u540C\u4E8B\u5EFA\u8BAE\u4F7F\u7528\u81EA\u52A8\u5316\u811A\u672C\u5904\u7406\u91CD\u590D\u62A5\u8868\uFF0C\u4F46\u73B0\u6709\u6570\u636E\u683C\u5F0F\u5E76\u4E0D\u7EDF\u4E00\u3002", "\u5148\u62FF\u4E00\u5468\u7684\u6570\u636E\u8BD5\u8FD0\u884C", "\u6574\u7406\u8F93\u5165\u683C\u5F0F\u518D\u505A\u81EA\u52A8\u5316"],
          ["\u884C\u4E1A\u53D8\u5316\u8BA9\u591A\u5E74\u79EF\u7D2F\u7684\u6280\u80FD\u9010\u6E10\u8FC7\u65F6\uFF0C\u57F9\u8BAD\u8BFE\u7A0B\u9700\u8981\u5360\u7528\u665A\u4E0A\u65F6\u95F4\u3002", "\u62A5\u540D\u5B66\u4E60\u65B0\u5DE5\u5177", "\u5411\u540C\u884C\u4E86\u89E3\u5B9E\u9645\u5C97\u4F4D\u9700\u6C42"],
          ["\u56E2\u961F\u7F29\u51CF\u9884\u7B97\uFF0C\u539F\u5B9A\u7684\u7528\u6237\u8BBF\u8C08\u53EA\u80FD\u4FDD\u7559\u4E00\u534A\u3002", "\u4F18\u5148\u8BBF\u8C08\u53D7\u5F71\u54CD\u6700\u5927\u7684\u7528\u6237", "\u6539\u7528\u8FDC\u7A0B\u8BBF\u8C08\u8986\u76D6\u66F4\u591A\u4EBA"],
          ["\u529E\u516C\u5BA4\u642C\u8FC1\u540E\uFF0C{name}\u6BCF\u5929\u901A\u52E4\u591A\u4E86\u56DB\u5341\u5206\u949F\uFF0C\u7A97\u8FB9\u5EA7\u4F4D\u5012\u662F\u80FD\u770B\u5230\u6CB3\u3002"],
          ["\u4E00\u4F4D\u9000\u4F11\u5DE5\u5320\u628A\u78E8\u635F\u7684\u91CF\u5C3A\u4EA4\u7ED9\u5F92\u5F1F\uFF0C\u5E76\u8BB2\u8D77\u7B2C\u4E00\u6B21\u505A\u574F\u96F6\u4EF6\u7684\u7ECF\u5386\u3002"],
          ["\u9879\u76EE\u4E0A\u7EBF\u540E\uFF0C\u5BA2\u670D\u6536\u5230\u4E00\u5C01\u611F\u8C22\u4FE1\uFF0C\u63D0\u5230\u4E00\u4E2A\u56E2\u961F\u51E0\u4E4E\u653E\u5F03\u7684\u5C0F\u529F\u80FD\u3002"],
          ["\u9762\u5305\u623F\u7684\u70E4\u7BB1\u63D0\u524D\u5347\u6E29\uFF0C\u7B2C\u4E00\u6279\u9762\u5305\u51FA\u7089\u65F6\u8857\u4E0A\u8FD8\u6CA1\u6709\u884C\u4EBA\u3002"],
          ["\u57F9\u8BAD\u4F1A\u4E0A\uFF0C\u4E00\u4F4D\u540C\u884C\u5206\u4EAB\u4E86\u5931\u8D25\u6848\u4F8B\uFF0C\u53F0\u4E0B\u7684\u4EBA\u5F00\u59CB\u8BA8\u8BBA\u76F8\u4F3C\u7684\u9690\u60A3\u3002"],
          ["{name}\u6574\u7406\u79BB\u804C\u540C\u4E8B\u7684\u6587\u4EF6\u5939\uFF0C\u53D1\u73B0\u8BB8\u591A\u5E2E\u52A9\u540E\u6765\u8005\u7684\u8BE6\u7EC6\u6CE8\u91CA\u3002"],
          ["\u5DE5\u4F5C\u5341\u5468\u5E74\u90A3\u5929\uFF0C\u5DE5\u724C\u4E0A\u7684\u7167\u7247\u5DF2\u7ECF\u892A\u8272\uFF0C\u95E8\u7981\u4F9D\u65E7\u8BA4\u5F97\u5B83\u3002"],
          ["\u9879\u76EE\u590D\u76D8\u65F6\uFF0C\u5927\u5BB6\u53D1\u73B0\u6700\u521D\u88AB\u5FFD\u7565\u7684\u4E00\u901A\u7535\u8BDD\u63D0\u524D\u66B4\u9732\u8FC7\u98CE\u9669\u3002"],
          ["\u5E97\u94FA\u5173\u95E8\u76D8\u70B9\uFF0C\u8D27\u67B6\u4E0A\u5356\u5F97\u6700\u6162\u7684\u5546\u54C1\u5374\u6709\u4E00\u4F4D\u56FA\u5B9A\u987E\u5BA2\u6BCF\u6708\u6765\u4E70\u3002"],
          ["\u8FDC\u7A0B\u4F1A\u8BAE\u7ED3\u675F\u540E\uFF0C{name}\u7EC8\u4E8E\u89C1\u5230\u4E86\u5408\u4F5C\u4E00\u5E74\u5374\u4ECE\u672A\u8C0B\u9762\u7684\u4F19\u4F34\u3002"]
        ],
        family: [
          ["\u7236\u4EB2\u4FEE\u81EA\u884C\u8F66\u65F6\u62E7\u574F\u4E86\u87BA\u4E1D\uFF0C\u96F6\u4EF6\u6563\u4E86\u4E00\u5730\uFF0C\u4ED6\u6709\u4E9B\u4E0D\u597D\u610F\u601D\u5730\u770B\u7740{name}\u3002", "\u966A\u7236\u4EB2\u67E5\u578B\u53F7\u4E70\u87BA\u4E1D", "\u8D76\u65F6\u95F4\uFF0C\u5148\u8BF7\u7236\u4EB2\u81EA\u5DF1\u6536\u62FE"],
          ["\u6BCD\u4EB2\u6574\u7406\u642C\u5BB6\u7EB8\u7BB1\uFF0C\u53D1\u73B0\u5916\u5A46\u7684\u83DC\u8C31\u88AB\u6CB9\u6E0D\u7C98\u4F4F\u4E86\u51E0\u9875\u3002", "\u966A\u6BCD\u4EB2\u9010\u9875\u6284\u4E0B\u83DC\u8C31", "\u8BA9\u6BCD\u4EB2\u5148\u628A\u7EB8\u7BB1\u6536\u597D"],
          ["{mother}\u505A\u996D\u65F6\u5FD8\u8BB0\u5173\u706B\uFF0C\u9505\u5E95\u70E7\u9ED1\uFF0C\u5979\u8BF4\u6700\u8FD1\u7761\u5F97\u4E0D\u592A\u597D\u3002", "\u966A\u5979\u9884\u7EA6\u68C0\u67E5\u7761\u7720", "\u5E2E\u5979\u6362\u4E00\u4E2A\u5E26\u5B9A\u65F6\u5668\u7684\u7089\u5177"],
          ["{father}\u63A5\u5230\u964C\u751F\u63A8\u9500\u7535\u8BDD\uFF0C\u5BF9\u65B9\u50AC\u4ED6\u7ACB\u5373\u8F6C\u8D26\u8D2D\u4E70\u4FDD\u5065\u54C1\u3002", "\u966A\u4ED6\u6838\u5B9E\u4EA7\u54C1\u548C\u8D26\u6237", "\u6559\u4ED6\u6302\u65AD\u5E76\u4FDD\u5B58\u53F7\u7801"],
          ["\u5BB6\u65CF\u805A\u9910\u8981\u5B89\u6392\u5EA7\u4F4D\uFF0C\u4E24\u4F4D\u591A\u5E74\u4E0D\u8BF4\u8BDD\u7684\u4EB2\u621A\u90FD\u7B54\u5E94\u4E86\u6765\u3002", "\u63D0\u524D\u8BE2\u95EE\u5404\u81EA\u7684\u5B89\u6392", "\u51C6\u5907\u5706\u684C\u8BA9\u5927\u5BB6\u81EA\u7531\u5165\u5EA7"],
          ["\u5144\u5F1F\u59D0\u59B9\u5BF9\u5206\u62C5\u7167\u62A4\u8D39\u7528\u6709\u4E0D\u540C\u60F3\u6CD5\uFF0C\u8D26\u5355\u5DF2\u7ECF\u653E\u5728\u684C\u4E0A\u3002", "\u5217\u51FA\u8D39\u7528\u5E76\u6309\u80FD\u529B\u5546\u91CF", "\u63D0\u51FA\u8F6E\u6D41\u627F\u62C5\u5177\u4F53\u4E8B\u52A1"],
          ["\u5BB6\u91CC\u7684\u8001\u623F\u5B50\u6F0F\u96E8\uFF0C\u4FEE\u5C4B\u9876\u7684\u62A5\u4EF7\u6BD4\u9884\u671F\u9AD8\uFF0C\u5899\u4E0A\u7684\u6C34\u8FF9\u8FD8\u5728\u6269\u5927\u3002", "\u8BF7\u4E24\u5BB6\u5E08\u5085\u5206\u522B\u4F30\u4EF7", "\u5148\u5904\u7406\u6F0F\u6C34\u6700\u4E25\u91CD\u7684\u4E00\u89D2"],
          ["{mother}\u60F3\u5B66\u89C6\u9891\u901A\u8BDD\uFF0C\u6BCF\u6B21\u6309\u9519\u6309\u94AE\u90FD\u4F1A\u628A\u6444\u50CF\u5934\u5BF9\u51C6\u5929\u82B1\u677F\u3002", "\u5199\u4E00\u5F20\u5E26\u56FE\u7684\u64CD\u4F5C\u5361", "\u6BCF\u5468\u7EA6\u5B9A\u65F6\u95F4\u4E00\u8D77\u7EC3\u4E60"],
          ["\u8FC7\u8282\u56DE\u5BB6\u7684\u8F66\u7968\u5DF2\u7ECF\u552E\u7F44\uFF0C\u5BB6\u4EBA\u5374\u6309\u539F\u8BA1\u5212\u51C6\u5907\u4E86\u4E00\u684C\u83DC\u3002", "\u548C\u5BB6\u4EBA\u6539\u7EA6\u4E0B\u5468\u56E2\u805A", "\u6253\u89C6\u9891\u7535\u8BDD\u966A\u5927\u5BB6\u5403\u996D"],
          ["\u5BB6\u4EBA\u628A{name}\u5C0F\u65F6\u5019\u7684\u5956\u72B6\u88C5\u8FDB\u76F8\u6846\uFF0C\u5374\u5FD8\u4E86\u95EE\u662F\u5426\u613F\u610F\u6302\u5728\u5BA2\u5385\u3002", "\u8BF4\u51FA\u5E0C\u671B\u6446\u653E\u7684\u4F4D\u7F6E", "\u8BB2\u8BB2\u5956\u72B6\u80CC\u540E\u7684\u8DA3\u4E8B"],
          ["{father}\u575A\u6301\u72EC\u81EA\u722C\u68AF\u5B50\u6362\u706F\u6CE1\uFF0C\u68AF\u811A\u5728\u5730\u7816\u4E0A\u6709\u4E9B\u6253\u6ED1\u3002", "\u6276\u4F4F\u68AF\u5B50\u966A\u4ED6\u66F4\u6362", "\u627E\u6765\u7A33\u56FA\u7684\u68AF\u51F3"],
          ["\u4EB2\u621A\u8BE2\u95EE\u6536\u5165\u548C\u5A5A\u4E8B\uFF0C\u996D\u684C\u4E0A\u7684\u6C14\u6C1B\u8D8A\u6765\u8D8A\u7D27\u7EF7\u3002", "\u793C\u8C8C\u8BF4\u660E\u4E0D\u60F3\u8BA8\u8BBA", "\u628A\u8BDD\u9898\u8F6C\u5230\u4EB2\u621A\u7684\u65B0\u83DC\u56ED"],
          ["\u5B69\u5B50\u628A\u679C\u6C41\u6D12\u5728\u5BB6\u5EAD\u76F8\u518C\u4E0A\uFF0C\u51E0\u5F20\u7167\u7247\u7684\u8FB9\u89D2\u5F00\u59CB\u5377\u66F2\u3002", "\u5148\u5438\u5E72\u6C34\u5206\u644A\u5F00\u7167\u7247", "\u548C\u5B69\u5B50\u4E00\u8D77\u5BFB\u627E\u7535\u5B50\u5907\u4EFD"],
          ["\u5BB6\u4EBA\u5EFA\u8BAE\u66FF{name}\u4FDD\u7BA1\u8BC1\u4EF6\uFF0C\u4EE5\u514D\u642C\u5BB6\u65F6\u5F04\u4E22\u3002", "\u5546\u91CF\u7EDF\u4E00\u5B58\u653E\u7684\u4F4D\u7F6E", "\u81EA\u5DF1\u4FDD\u7BA1\u5E76\u544A\u77E5\u7D27\u6025\u8054\u7CFB\u4EBA"],
          ["{mother}\u60F3\u628A\u9633\u53F0\u6539\u6210\u83DC\u56ED\uFF0C\u5176\u4ED6\u4EBA\u62C5\u5FC3\u667E\u8863\u670D\u6CA1\u6709\u5730\u65B9\u3002", "\u753B\u51FA\u79CD\u690D\u548C\u667E\u8863\u7684\u5206\u533A", "\u5148\u8BD5\u79CD\u51E0\u76C6\u9999\u8349"],
          ["\u5BB6\u5EAD\u8D26\u672C\u663E\u793A\u6BCF\u6708\u8BA2\u9605\u8D39\u7528\u4E0D\u65AD\u589E\u52A0\uFF0C\u6709\u51E0\u9879\u5DF2\u7ECF\u65E0\u4EBA\u4F7F\u7528\u3002", "\u548C\u5BB6\u4EBA\u9010\u9879\u6838\u5BF9\u53D6\u6D88", "\u8F6E\u6D41\u68C0\u67E5\u5404\u81EA\u8D1F\u8D23\u7684\u8D26\u5355"],
          ["{father}\u62FF\u51FA\u4E00\u5F20\u5E74\u8F7B\u65F6\u7684\u8F66\u7968\uFF0C\u8BB2\u8D77\u79BB\u5F00\u5BB6\u4E61\u627E\u5DE5\u4F5C\u7684\u7B2C\u4E00\u5929\u3002", "\u5F55\u4E0B\u4ED6\u613F\u610F\u5206\u4EAB\u7684\u6545\u4E8B", "\u966A\u4ED6\u5728\u5730\u56FE\u4E0A\u627E\u5F53\u5E74\u7684\u8DEF\u7EBF"],
          ["\u5BB6\u4EBA\u8BA1\u5212\u7ED9\u957F\u8F88\u5E86\u751F\uFF0C\u957F\u8F88\u5374\u8BF4\u4E0D\u60F3\u53C2\u52A0\u70ED\u95F9\u7684\u5BB4\u5E2D\u3002", "\u6309\u957F\u8F88\u610F\u613F\u51C6\u5907\u5C0F\u9910", "\u8BE2\u95EE\u662F\u5426\u613F\u610F\u89C1\u51E0\u4F4D\u8001\u53CB"],
          ["\u5B69\u5B50\u7684\u5B66\u6821\u6F14\u51FA\u548C\u5BB6\u5EAD\u9884\u7EA6\u649E\u671F\uFF0C\u6240\u6709\u4EBA\u90FD\u5728\u7B49\u4E00\u4E2A\u5B89\u6392\u3002", "\u534F\u8C03\u53E6\u4E00\u4F4D\u5BB6\u4EBA\u53BB\u770B\u6F14\u51FA", "\u8BE2\u95EE\u80FD\u5426\u8C03\u6574\u9884\u7EA6"],
          ["\u4EB2\u5C5E\u501F\u8D70\u7684\u5DE5\u5177\u8FDF\u8FDF\u672A\u8FD8\uFF0C\u5BB6\u91CC\u7684\u6C34\u9F99\u5934\u6B63\u597D\u9700\u8981\u7EF4\u4FEE\u3002", "\u53D1\u6D88\u606F\u7EA6\u5B9A\u5F52\u8FD8\u65F6\u95F4", "\u5148\u501F\u90BB\u5C45\u7684\u5DE5\u5177\u5E94\u6025"],
          ["{mother}\u51C6\u5907\u6254\u6389\u65E7\u5927\u8863\uFF0C\u53E3\u888B\u91CC\u5374\u6478\u51FA\u4E00\u5C01\u6CA1\u6709\u5BC4\u51FA\u7684\u4FE1\u3002", "\u7ED9\u5979\u65F6\u95F4\u72EC\u81EA\u8BFB\u4FE1", "\u8BE2\u95EE\u662F\u5426\u9700\u8981\u5E2E\u5FD9\u4FDD\u5B58"],
          ["\u5BB6\u91CC\u8BA8\u8BBA\u5BA0\u7269\u7531\u8C01\u7167\u987E\uFF0C\u65C5\u884C\u671F\u95F4\u7684\u5582\u98DF\u548C\u770B\u75C5\u90FD\u9700\u8981\u5B89\u6392\u3002", "\u6392\u4E00\u5F20\u7167\u62A4\u8F6E\u503C\u8868", "\u8054\u7CFB\u719F\u6089\u5BA0\u7269\u7684\u5BC4\u517B\u4EBA"],
          ["\u996D\u684C\u4E0A\u4E00\u9053\u83DC\u8FDE\u7EED\u51E0\u5468\u5269\u4E0B\uFF0C\u505A\u996D\u7684\u4EBA\u4EE5\u4E3A\u5927\u5BB6\u53EA\u662F\u80C3\u53E3\u4E0D\u597D\u3002", "\u6E29\u548C\u5730\u8BA8\u8BBA\u53E3\u5473", "\u63D0\u51FA\u8F6E\u6D41\u5B89\u6392\u83DC\u5355"],
          ["{father}\u60F3\u53C2\u52A0\u793E\u533A\u5408\u5531\u56E2\uFF0C\u5374\u62C5\u5FC3\u81EA\u5DF1\u4E94\u97F3\u4E0D\u5168\u3002", "\u966A\u4ED6\u53BB\u8BD5\u542C\u4E00\u6B21", "\u5E2E\u4ED6\u5411\u7EC4\u7EC7\u8005\u8BE2\u95EE\u5165\u56E2\u6761\u4EF6"],
          ["\u5BB6\u4EBA\u6536\u5230\u8FDC\u623F\u4EB2\u621A\u7684\u6C42\u52A9\uFF0C\u91D1\u989D\u8D85\u51FA\u8FD9\u4E2A\u6708\u7684\u7ED3\u4F59\u3002", "\u5148\u4E86\u89E3\u6025\u9700\u652F\u4ED8\u7684\u9879\u76EE", "\u5546\u91CF\u80FD\u627F\u62C5\u7684\u5177\u4F53\u989D\u5EA6"],
          ["\u642C\u5BB6\u6E05\u70B9\u65F6\uFF0C\u4E00\u53EA\u7F3A\u53E3\u7684\u7897\u8BA9\u5BB6\u4EBA\u60F3\u8D77\u591A\u5E74\u524D\u62E5\u6324\u7684\u53A8\u623F\u3002"],
          ["{mother}\u5728\u7535\u8BDD\u91CC\u8BFB\u5929\u6C14\u9884\u62A5\uFF0C\u6700\u540E\u624D\u8BF4\u81EA\u5DF1\u79CD\u7684\u8309\u8389\u5F00\u4E86\u7B2C\u4E00\u6735\u82B1\u3002"],
          ["{father}\u628A\u5E38\u7528\u5DE5\u5177\u6309\u5927\u5C0F\u6302\u56DE\u5899\u4E0A\uFF0C\u7A7A\u51FA\u7684\u94A9\u5B50\u7559\u7ED9\u501F\u51FA\u53BB\u7684\u6273\u624B\u3002"],
          ["\u5BB6\u65CF\u7FA4\u91CC\u4F20\u6765\u4E00\u5F20\u65E7\u5408\u7167\uFF0C\u51E0\u4E2A\u4EBA\u5BF9\u62CD\u6444\u5730\u70B9\u6709\u5B8C\u5168\u4E0D\u540C\u7684\u8BB0\u5FC6\u3002"],
          ["\u9664\u5915\u5305\u997A\u5B50\u65F6\uFF0C\u4E00\u679A\u786C\u5E01\u88AB\u4ED4\u7EC6\u6D17\u51C0\uFF0C\u85CF\u8FDB\u4E86\u8936\u5B50\u6700\u6574\u9F50\u7684\u90A3\u4E2A\u997A\u5B50\u3002"],
          ["\u5BB6\u4EBA\u4E00\u8D77\u6E05\u7406\u50A8\u85CF\u5BA4\uFF0C\u627E\u5230\u4E00\u76D2\u591A\u5E74\u672A\u62C6\u5C01\u7684\u8282\u65E5\u706F\uFF0C\u63D2\u4E0A\u540E\u4ECD\u6709\u51E0\u9897\u4EAE\u7740\u3002"],
          ["\u4E00\u573A\u5927\u96E8\u540E\uFF0C{name}\u966A\u5BB6\u4EBA\u628A\u9633\u53F0\u7684\u82B1\u76C6\u642C\u56DE\u539F\u4F4D\uFF0C\u6CE5\u571F\u5728\u5730\u4E0A\u7559\u4E0B\u4E00\u4E32\u5370\u5B50\u3002"]
        ],
        love: [
          ["\u7EA6\u4F1A\u7684\u9910\u5385\u4E34\u65F6\u505C\u7535\uFF0C\u5BF9\u65B9\u63D0\u8BAE\u53BB\u8857\u89D2\u5403\u521A\u51FA\u9505\u7684\u9984\u9968\u3002", "\u4E00\u8D77\u53BB\u627E\u9984\u9968\u644A", "\u5148\u95EE\u5BF9\u65B9\u662F\u5426\u4ECB\u610F\u6539\u5929"],
          ["\u5BF9\u65B9\u8BB0\u4F4F\u4E86{name}\u4E0D\u559D\u592A\u751C\u7684\u996E\u6599\uFF0C\u70B9\u5355\u65F6\u7279\u610F\u8BF7\u5E97\u5458\u5C11\u653E\u7CD6\u3002", "\u8BB0\u4E0B\u5BF9\u65B9\u559C\u6B22\u7684\u53E3\u5473", "\u8BF4\u51FA\u8FD9\u4EFD\u7EC6\u5FC3\u8BA9\u81EA\u5DF1\u5F00\u5FC3"],
          ["\u4E24\u4EBA\u5BF9\u5468\u672B\u5B89\u6392\u6709\u5206\u6B67\uFF1A\u4E00\u4E2A\u60F3\u722C\u5C71\uFF0C\u4E00\u4E2A\u53EA\u60F3\u5728\u5BB6\u4F11\u606F\u3002", "\u5546\u91CF\u534A\u5929\u51FA\u95E8\u534A\u5929\u4F11\u606F", "\u5404\u81EA\u5B89\u6392\u540E\u5171\u8FDB\u665A\u9910"],
          ["\u4E00\u6761\u91CD\u8981\u6D88\u606F\u8FDF\u8FDF\u6CA1\u6709\u56DE\u590D\uFF0C\u89C1\u9762\u540E\u624D\u77E5\u9053\u5BF9\u65B9\u6B63\u5728\u5904\u7406\u5BB6\u4E2D\u6025\u4E8B\u3002", "\u542C\u5BF9\u65B9\u8BB2\u5B8C\u8FD9\u51E0\u5929\u7684\u4E8B", "\u5546\u91CF\u5FD9\u788C\u65F6\u5982\u4F55\u62A5\u5E73\u5B89"],
          ["\u5BF9\u65B9\u6536\u5230\u5916\u5730\u5DE5\u4F5C\u9080\u8BF7\uFF0C\u671F\u9650\u53EA\u6709\u4E00\u5E74\uFF0C\u53CC\u65B9\u90FD\u4E0D\u60F3\u66FF\u5F7C\u6B64\u505A\u51B3\u5B9A\u3002", "\u8BA8\u8BBA\u5F02\u5730\u63A2\u671B\u548C\u8D39\u7528", "\u5148\u542C\u5BF9\u65B9\u5BF9\u5DE5\u4F5C\u7684\u671F\u5F85"],
          ["\u4E24\u4EBA\u4E00\u8D77\u7EC4\u88C5\u4E66\u67B6\uFF0C\u8BF4\u660E\u4E66\u7684\u6700\u540E\u4E00\u6B65\u53D1\u73B0\u4FA7\u677F\u88C5\u53CD\u4E86\u3002", "\u62C6\u5F00\u91CD\u88C5\u5E76\u91CD\u65B0\u5206\u5DE5", "\u5148\u4F11\u606F\u518D\u4E00\u8D77\u68C0\u67E5\u56FE\u7EB8"],
          ["\u7EAA\u5FF5\u65E5\u5F53\u5929\u5927\u96E8\u5C01\u8DEF\uFF0C\u9884\u8BA2\u7684\u9732\u5929\u7535\u5F71\u53D6\u6D88\u4E86\u653E\u6620\u3002", "\u5728\u5BB6\u6311\u4E00\u90E8\u65E7\u7535\u5F71", "\u6539\u7EA6\u653E\u6674\u540E\u7684\u573A\u6B21"],
          ["{name}\u65E0\u610F\u4E2D\u542C\u5230\u4F34\u4FA3\u5411\u670B\u53CB\u8C08\u8BBA\u4E24\u4EBA\u7684\u4E89\u6267\uFF0C\u611F\u5230\u9690\u79C1\u88AB\u66B4\u9732\u3002", "\u8BF4\u660E\u54EA\u4E9B\u4E8B\u60C5\u5E0C\u671B\u4FDD\u5BC6", "\u7EA6\u5B9A\u4EE5\u540E\u5982\u4F55\u5BFB\u6C42\u670B\u53CB\u652F\u6301"],
          ["\u5BF9\u65B9\u4E3B\u52A8\u4ECB\u7ECD\u81EA\u5DF1\u7684\u670B\u53CB\uFF0C\u996D\u684C\u4E0A\u6709\u8BB8\u591A{name}\u542C\u4E0D\u61C2\u7684\u65E7\u7B11\u8BDD\u3002", "\u8BF7\u5927\u5BB6\u8BB2\u8BB2\u7B11\u8BDD\u7684\u6765\u5386", "\u5206\u4EAB\u4E00\u4EF6\u81EA\u5DF1\u7684\u8DA3\u4E8B"],
          ["\u4E24\u4EBA\u51C6\u5907\u5171\u540C\u79DF\u623F\uFF0C\u5374\u5BF9\u9884\u7B97\u548C\u901A\u52E4\u8DDD\u79BB\u6709\u4E0D\u540C\u5E95\u7EBF\u3002", "\u5206\u522B\u5217\u51FA\u5FC5\u8981\u6761\u4EF6", "\u4E00\u8D77\u6838\u7B97\u79DF\u91D1\u4E0E\u4EA4\u901A\u8D39"],
          ["\u4F34\u4FA3\u751F\u75C5\u65F6\u575A\u6301\u7167\u5E38\u5DE5\u4F5C\uFF0C\u9000\u70E7\u836F\u548C\u6C34\u90FD\u88AB\u653E\u5728\u5E8A\u5934\u3002", "\u8BE2\u95EE\u9700\u8981\u600E\u6837\u7684\u7167\u987E", "\u5E2E\u5FD9\u8054\u7CFB\u53EF\u4EE5\u4EE3\u73ED\u7684\u4EBA"],
          ["\u5BF9\u65B9\u9001\u6765\u4E00\u76C6\u690D\u7269\uFF0C\u63D0\u9192{name}\u5B83\u559C\u6B22\u6563\u5C04\u5149\u800C\u4E0D\u662F\u76F4\u6652\u3002", "\u628A\u690D\u7269\u653E\u5230\u7A97\u5E18\u65C1", "\u4E00\u8D77\u67E5\u627E\u6D47\u6C34\u5468\u671F"],
          ["\u5206\u624B\u540E\uFF0C\u4E66\u67B6\u4E0A\u8FD8\u7559\u7740\u4E00\u672C\u501F\u6765\u7684\u4E66\uFF0C\u6249\u9875\u5199\u7740\u5BF9\u65B9\u7684\u540D\u5B57\u3002", "\u7EA6\u5B9A\u65B9\u4FBF\u7684\u5F52\u8FD8\u65B9\u5F0F", "\u8BF7\u5171\u540C\u670B\u53CB\u4EE3\u4E3A\u8F6C\u4EA4"],
          ["\u4E00\u6B21\u4E89\u8BBA\u4E2D\uFF0C{name}\u53D1\u73B0\u81EA\u5DF1\u4E00\u76F4\u5728\u51C6\u5907\u53CD\u9A73\uFF0C\u6CA1\u6709\u542C\u6E05\u5BF9\u65B9\u7684\u62C5\u5FE7\u3002", "\u590D\u8FF0\u5BF9\u65B9\u7684\u987E\u8651", "\u6682\u505C\u4E89\u8BBA\uFF0C\u7EA6\u5B9A\u7A0D\u540E\u518D\u8C08"],
          ["\u4E24\u4EBA\u4E00\u8D77\u505A\u996D\uFF0C\u76D0\u7F50\u548C\u7CD6\u7F50\u653E\u53CD\u4E86\uFF0C\u6C64\u5C1D\u8D77\u6765\u51FA\u4E4E\u610F\u6599\u5730\u751C\u3002", "\u4E00\u8D77\u60F3\u529E\u6CD5\u8865\u6551", "\u91CD\u65B0\u505A\u6C64\u5E76\u7ED9\u7F50\u5B50\u8D34\u6807\u7B7E"],
          ["\u7535\u5F71\u9662\u6563\u573A\u65F6\uFF0C\u8EAB\u65C1\u7684\u4EBA\u8FD8\u5728\u8BA8\u8BBA\u7247\u5C3E\u90A3\u4E2A\u6CA1\u6709\u8BF4\u51FA\u53E3\u7684\u544A\u522B\u3002"],
          ["\u65C5\u884C\u5F52\u6765\uFF0C\u4E24\u4EBA\u7684\u8F66\u7968\u5939\u5728\u540C\u4E00\u672C\u5730\u56FE\u91CC\uFF0C\u6298\u75D5\u6070\u597D\u91CD\u5408\u3002"],
          ["\u5BF9\u65B9\u5728\u5FD9\u788C\u7684\u4E00\u5468\u7ED3\u675F\u540E\u5BC4\u6765\u660E\u4FE1\u7247\uFF0C\u753B\u7684\u662F\u66FE\u4E00\u8D77\u8D70\u8FC7\u7684\u6865\u3002"],
          ["\u665A\u996D\u540E\u4E00\u8D77\u6563\u6B65\uFF0C\u8DEF\u706F\u4E0B\u7684\u5F71\u5B50\u5FFD\u957F\u5FFD\u77ED\uFF0C\u8C01\u4E5F\u6CA1\u6709\u6025\u7740\u8BF4\u8BDD\u3002"],
          ["{name}\u5728\u65E7\u804A\u5929\u8BB0\u5F55\u4E2D\u627E\u5230\u4E00\u5F20\u6A21\u7CCA\u7684\u7167\u7247\uFF0C\u60F3\u8D77\u521D\u6B21\u89C1\u9762\u65F6\u4E0B\u7740\u96E8\u3002"],
          ["\u4F34\u4FA3\u7EC3\u4E60\u4E00\u9053\u5BB6\u4E61\u83DC\uFF0C\u53A8\u623F\u91CC\u7684\u9999\u6599\u5473\u8BA9\u7535\u8BDD\u90A3\u5934\u7684\u5BB6\u4EBA\u7B11\u4E86\u8D77\u6765\u3002"],
          ["\u4E24\u4EBA\u5404\u81EA\u8BFB\u4E66\uFF0C\u5076\u5C14\u628A\u559C\u6B22\u7684\u53E5\u5B50\u5FF5\u7ED9\u5BF9\u65B9\u542C\uFF0C\u8336\u6C34\u6162\u6162\u51C9\u4E86\u3002"],
          ["\u706B\u8F66\u8FDB\u7AD9\u524D\uFF0C\u5BF9\u65B9\u4ECE\u4EBA\u7FA4\u4E2D\u6325\u624B\uFF0C\u624B\u91CC\u4E3E\u7740\u4E00\u628A\u989C\u8272\u9C9C\u4EAE\u7684\u4F1E\u3002"],
          ["\u4E00\u8D77\u79CD\u7684\u8584\u8377\u957F\u51FA\u4E86\u65B0\u53F6\uFF0C\u7A97\u53F0\u4E0A\u591A\u4E86\u4E00\u53EA\u6807\u8BB0\u6D47\u6C34\u65E5\u671F\u7684\u5C0F\u724C\u3002"],
          ["\u591A\u5E74\u540E\u91CD\u8BBF\u521D\u89C1\u7684\u5496\u5561\u9986\uFF0C\u539F\u6765\u7684\u5E97\u5458\u5DF2\u7ECF\u4E0D\u5728\uFF0C\u7A97\u8FB9\u7684\u684C\u5B50\u8FD8\u5728\u3002"]
        ],
        health: [
          ["\u8FDE\u7EED\u51E0\u5929\u7761\u7720\u4E0D\u8DB3\uFF0C{name}\u5728\u7B49\u8F66\u65F6\u5DEE\u70B9\u5750\u8FC7\u7AD9\u3002", "\u8C03\u6574\u7761\u524D\u5DE5\u4F5C\u65F6\u95F4", "\u8BB0\u5F55\u7761\u7720\u5E76\u54A8\u8BE2\u533B\u751F"],
          ["\u4F53\u68C0\u62A5\u544A\u6709\u4E00\u9879\u6307\u6807\u8D85\u51FA\u53C2\u8003\u8303\u56F4\uFF0C\u590D\u67E5\u5EFA\u8BAE\u5199\u5728\u9875\u811A\u3002", "\u9884\u7EA6\u533B\u751F\u89E3\u91CA\u62A5\u544A", "\u6574\u7406\u8FD1\u671F\u7528\u836F\u8BB0\u5F55"],
          ["\u642C\u91CD\u7269\u540E\u8170\u90E8\u75BC\u75DB\u6301\u7EED\u4E86\u51E0\u5929\uFF0C\u5F2F\u8170\u7A7F\u978B\u53D8\u5F97\u56F0\u96BE\u3002", "\u51CF\u5C11\u8D1F\u91CD\u5E76\u5BFB\u6C42\u8BCA\u7597", "\u8BF7\u540C\u4E8B\u534F\u52A9\u642C\u8FD0"],
          ["\u7259\u9F7F\u9047\u51B7\u65F6\u523A\u75DB\uFF0C\u9884\u7EA6\u5355\u4E0A\u6700\u8FD1\u7684\u53F7\u5728\u4E0B\u5468\u3002", "\u9884\u7EA6\u7259\u79D1\u68C0\u67E5", "\u5148\u907F\u5F00\u523A\u6FC0\u5E76\u8BB0\u5F55\u75C7\u72B6"],
          ["\u533B\u751F\u5EFA\u8BAE\u9010\u6B65\u589E\u52A0\u6D3B\u52A8\u91CF\uFF0C{name}\u6240\u5728\u7684\u8857\u533A\u6709\u4E00\u6761\u5E73\u5766\u7684\u6B65\u9053\u3002", "\u4ECE\u77ED\u8DDD\u79BB\u6563\u6B65\u5F00\u59CB", "\u627E\u670B\u53CB\u7EA6\u5B9A\u56FA\u5B9A\u6563\u6B65\u65F6\u95F4"],
          ["\u65B0\u914D\u7684\u773C\u955C\u6234\u7740\u5934\u6655\uFF0C\u955C\u7247\u8FB9\u7F18\u770B\u4E1C\u897F\u6709\u4E9B\u53D8\u5F62\u3002", "\u56DE\u5E97\u68C0\u67E5\u955C\u7247\u548C\u4F69\u6234", "\u8BB0\u5F55\u4E0D\u9002\u5E76\u54A8\u8BE2\u773C\u79D1"],
          ["\u957F\u671F\u4F7F\u7528\u7535\u8111\u540E\u624B\u8155\u53D1\u9178\uFF0C\u684C\u6CBF\u6B63\u597D\u538B\u5728\u624B\u81C2\u4E0B\u65B9\u3002", "\u8C03\u6574\u684C\u6905\u548C\u952E\u76D8\u4F4D\u7F6E", "\u5B89\u6392\u95F4\u6B47\u5E76\u54A8\u8BE2\u4E13\u4E1A\u4EBA\u58EB"],
          ["\u5BB6\u4EBA\u63D0\u9192{name}\u5DF2\u7ECF\u5F88\u4E45\u6CA1\u6709\u68C0\u67E5\u75AB\u82D7\u63A5\u79CD\u8BB0\u5F55\u3002", "\u67E5\u627E\u63A5\u79CD\u672C\u5E76\u54A8\u8BE2\u95E8\u8BCA", "\u628A\u5EFA\u8BAE\u63A5\u79CD\u65F6\u95F4\u8BB0\u5165\u65E5\u5386"],
          ["\u60C5\u7EEA\u4F4E\u843D\u6301\u7EED\u5F71\u54CD\u5403\u996D\u548C\u5DE5\u4F5C\uFF0C\u670B\u53CB\u6CE8\u610F\u5230{name}\u6700\u8FD1\u5F88\u5C11\u51FA\u95E8\u3002", "\u5411\u53EF\u4FE1\u4EFB\u7684\u4EBA\u8BF4\u660E\u8FD1\u51B5", "\u9884\u7EA6\u4E13\u4E1A\u4EBA\u5458\u8C08\u8C08"],
          ["\u4E00\u6B21\u722C\u697C\u540E\u80F8\u53E3\u4E0D\u9002\uFF0C\u4F11\u606F\u7247\u523B\u624D\u7F13\u89E3\u3002", "\u5C3D\u5FEB\u5BFB\u6C42\u533B\u7597\u8BC4\u4F30", "\u544A\u8BC9\u8EAB\u8FB9\u4EBA\u5E76\u505C\u6B62\u6D3B\u52A8"],
          ["\u836F\u76D2\u91CC\u7684\u836F\u7247\u5916\u5F62\u76F8\u4F3C\uFF0C\u65B0\u5904\u65B9\u53C8\u589E\u52A0\u4E86\u4E00\u79CD\u7528\u836F\u3002", "\u8BF7\u836F\u5E08\u6838\u5BF9\u670D\u836F\u65B9\u6CD5", "\u7528\u6807\u6CE8\u6E05\u695A\u7684\u836F\u76D2\u6574\u7406"],
          ["\u53A8\u623F\u5730\u9762\u6F6E\u6E7F\uFF0C{name}\u9669\u4E9B\u6ED1\u5012\uFF0C\u62D6\u978B\u7684\u978B\u5E95\u5DF2\u7ECF\u78E8\u5E73\u3002", "\u64E6\u5E72\u5730\u9762\u5E76\u66F4\u6362\u62D6\u978B", "\u52A0\u88C5\u9632\u6ED1\u57AB"],
          ["\u542C\u5BB6\u4EBA\u8BF4\u8BDD\u65F6\u603B\u8981\u8BF7\u5BF9\u65B9\u91CD\u590D\uFF0C\u7535\u89C6\u97F3\u91CF\u4E5F\u4E0D\u77E5\u4E0D\u89C9\u8C03\u9AD8\u4E86\u3002", "\u9884\u7EA6\u542C\u529B\u68C0\u67E5", "\u5728\u5B89\u9759\u73AF\u5883\u4E0B\u548C\u5BB6\u4EBA\u4EA4\u8C08"],
          ["\u6362\u5B63\u540E\u76AE\u80A4\u53CD\u590D\u53D1\u75D2\uFF0C{name}\u53D1\u73B0\u65B0\u6D17\u8863\u6DB2\u7684\u6C14\u5473\u5F88\u6D53\u3002", "\u8BB0\u5F55\u63A5\u89E6\u7269\u5E76\u54A8\u8BE2\u533B\u751F", "\u6682\u505C\u4F7F\u7528\u65B0\u6D17\u8863\u6DB2"],
          ["\u957F\u9014\u65C5\u884C\u524D\uFF0C{name}\u53D1\u73B0\u968F\u8EAB\u836F\u7269\u5269\u4F59\u91CF\u4E0D\u8DB3\uFF0C\u76EE\u7684\u5730\u4E5F\u4E0D\u719F\u6089\u3002", "\u63D0\u524D\u8054\u7CFB\u533B\u751F\u5B89\u6392\u836F\u7269", "\u51C6\u5907\u5904\u65B9\u4FE1\u606F\u548C\u836F\u54C1\u6E05\u5355"],
          ["\u6E05\u6668\u7684\u516C\u56ED\u91CC\uFF0C\u6709\u4EBA\u6162\u6162\u7EC3\u4E60\u4F38\u5C55\uFF0C\u8349\u53F6\u4E0A\u8FD8\u6302\u7740\u9732\u6C34\u3002"],
          ["\u590D\u8BCA\u65F6\uFF0C\u533B\u751F\u628A\u51E0\u6B21\u68C0\u67E5\u7ED3\u679C\u653E\u5728\u4E00\u8D77\uFF0C\u89E3\u91CA\u4E86\u6307\u6807\u968F\u65F6\u95F4\u7684\u53D8\u5316\u3002"],
          ["{name}\u5B66\u4F1A\u7528\u66F4\u8212\u670D\u7684\u59FF\u52BF\u63D0\u83DC\u7BEE\uFF0C\u56DE\u5BB6\u540E\u80A9\u8180\u6CA1\u6709\u4EE5\u524D\u90A3\u4E48\u9178\u3002"],
          ["\u4E00\u573A\u611F\u5192\u8BA9\u65E5\u7A0B\u6162\u4E0B\u6765\uFF0C\u7A97\u53F0\u4E0A\u7684\u6C34\u676F\u88AB\u5BB6\u4EBA\u53CA\u65F6\u7EED\u6EE1\u3002"],
          ["\u68C0\u67E5\u7ED3\u675F\u540E\uFF0C\u62A4\u58EB\u9012\u6765\u4E00\u5F20\u5199\u7740\u4E0B\u6B21\u9884\u7EA6\u65E5\u671F\u7684\u5C0F\u5361\u7247\u3002"],
          ["{name}\u5728\u65E5\u5386\u4E0A\u6807\u8BB0\u6563\u6B65\u7684\u65E5\u5B50\uFF0C\u53D1\u73B0\u516C\u56ED\u91CC\u7684\u6811\u5DF2\u7ECF\u6362\u4E86\u5B63\u8282\u3002"],
          ["\u996D\u540E\u7684\u4E00\u5C0F\u6BB5\u6B65\u884C\u6210\u4E86\u4E60\u60EF\uFF0C\u8857\u89D2\u5356\u82B1\u7684\u4EBA\u6E10\u6E10\u8BA4\u51FA\u4E86{name}\u3002"],
          ["\u4E00\u526F\u65B0\u7684\u6276\u624B\u5B89\u88C5\u5728\u6D74\u5BA4\u5899\u4E0A\uFF0C\u591C\u91CC\u8FDB\u51FA\u65F6\u624B\u8FB9\u591A\u4E86\u4E00\u5904\u652F\u6491\u3002"],
          ["\u5EB7\u590D\u8BAD\u7EC3\u4E2D\uFF0C\u4E00\u4E2A\u539F\u672C\u56F0\u96BE\u7684\u52A8\u4F5C\u7EC8\u4E8E\u53EF\u4EE5\u5E73\u7A33\u5730\u5B8C\u6210\u3002"],
          ["\u5348\u7761\u9192\u6765\uFF0C{name}\u53D1\u73B0\u7A97\u5E18\u6321\u4F4F\u4E86\u523A\u773C\u7684\u9633\u5149\uFF0C\u623F\u95F4\u5B89\u9759\u800C\u51C9\u723D\u3002"]
        ],
        society: [
          ["\u793E\u533A\u516C\u544A\u8BF4\u516C\u4EA4\u7AD9\u5C06\u5411\u524D\u8FC1\u79FB\uFF0C\u884C\u52A8\u4E0D\u4FBF\u7684\u5C45\u6C11\u62C5\u5FC3\u8FC7\u8857\u66F4\u8FDC\u3002", "\u5411\u542C\u8BC1\u4F1A\u63D0\u4EA4\u8FC7\u8857\u5EFA\u8BAE", "\u966A\u90BB\u5C45\u6D4B\u91CF\u5B9E\u9645\u6B65\u884C\u8DEF\u7EBF"],
          ["\u56FE\u4E66\u9986\u51C6\u5907\u7F29\u77ED\u5468\u672B\u5F00\u653E\u65F6\u95F4\uFF0C\u9644\u8FD1\u5B66\u751F\u6B63\u5728\u6536\u96C6\u4F7F\u7528\u60C5\u51B5\u3002", "\u8BB0\u5F55\u5468\u672B\u5230\u9986\u4EBA\u6570", "\u5411\u9986\u65B9\u63D0\u51FA\u8F6E\u73ED\u5F00\u653E\u5EFA\u8BAE"],
          ["\u5C0F\u533A\u5783\u573E\u5206\u7C7B\u70B9\u7684\u6807\u8BC6\u892A\u8272\uFF0C\u5C45\u6C11\u5E38\u628A\u53A8\u4F59\u653E\u8FDB\u56DE\u6536\u6876\u3002", "\u548C\u7269\u4E1A\u66F4\u65B0\u6E05\u6670\u6807\u8BC6", "\u7EC4\u7EC7\u90BB\u5C45\u8BA8\u8BBA\u6295\u653E\u65F6\u95F4"],
          ["\u66B4\u96E8\u540E\u8857\u89D2\u79EF\u6C34\uFF0C\u4E95\u76D6\u9644\u8FD1\u5806\u6EE1\u843D\u53F6\uFF0C\u884C\u4EBA\u53EA\u80FD\u7ED5\u5230\u8F66\u9053\u4E0A\u3002", "\u5411\u5E02\u653F\u90E8\u95E8\u62A5\u544A\u4F4D\u7F6E", "\u63D0\u9192\u8DEF\u4EBA\u907F\u5F00\u79EF\u6C34"],
          ["\u90BB\u5C45\u63D0\u8BAE\u628A\u95F2\u7F6E\u7A7A\u5730\u6539\u6210\u505C\u8F66\u4F4D\uFF0C\u53E6\u4E00\u7FA4\u4EBA\u5E0C\u671B\u4FDD\u7559\u6811\u836B\u3002", "\u6536\u96C6\u5C45\u6C11\u7684\u4F7F\u7528\u9700\u6C42", "\u63D0\u8BAE\u6BD4\u8F83\u7EFF\u5730\u4E0E\u505C\u8F66\u65B9\u6848"],
          ["\u5FD7\u613F\u8005\u62DB\u52DF\u9700\u8981\u5468\u672B\u642C\u8FD0\u6350\u8D60\u7269\u8D44\uFF0C\u540D\u5355\u4E0A\u7684\u53F8\u673A\u8FD8\u7F3A\u4E00\u4EBA\u3002", "\u62A5\u540D\u534F\u52A9\u5206\u62E3", "\u8054\u7CFB\u6709\u8F66\u8F86\u7684\u719F\u4EBA\u8BE2\u95EE"],
          ["\u516C\u5171\u957F\u6905\u88AB\u6D82\u9E26\u8986\u76D6\uFF0C\u6709\u4EBA\u60F3\u7ACB\u5373\u6E05\u6D17\uFF0C\u4E5F\u6709\u4EBA\u8BA4\u51FA\u753B\u7684\u662F\u793E\u533A\u5386\u53F2\u3002", "\u5148\u62CD\u7167\u8BB0\u5F55\u5E76\u8BE2\u95EE\u4F5C\u8005", "\u63D0\u8BAE\u5171\u540C\u8BBE\u8BA1\u5408\u6CD5\u5C55\u793A\u5899"],
          ["\u697C\u9053\u7167\u660E\u574F\u4E86\u51E0\u5929\uFF0C\u591C\u91CC\u9001\u8D27\u7684\u4EBA\u5DEE\u70B9\u8E29\u7A7A\u53F0\u9636\u3002", "\u62A5\u4FEE\u5E76\u6807\u660E\u5177\u4F53\u697C\u5C42", "\u5728\u7EF4\u4FEE\u524D\u63D0\u9192\u90BB\u5C45\u6CE8\u610F"],
          ["\u793E\u533A\u4F1A\u8BAE\u4F7F\u7528\u7684\u8D44\u6599\u53EA\u6709\u4E00\u79CD\u8BED\u8A00\uFF0C\u65B0\u642C\u6765\u7684\u5C45\u6C11\u96BE\u4EE5\u53C2\u4E0E\u3002", "\u5E2E\u52A9\u7FFB\u8BD1\u4F1A\u8BAE\u6458\u8981", "\u5EFA\u8BAE\u7EC4\u7EC7\u8005\u63D0\u4F9B\u591A\u8BED\u8A00\u6750\u6599"],
          ["\u5E02\u573A\u644A\u4E3B\u51C6\u5907\u505C\u4E1A\uFF0C\u5E38\u6765\u4E70\u83DC\u7684\u8001\u4EBA\u62C5\u5FC3\u4EE5\u540E\u8D70\u4E0D\u5230\u66F4\u8FDC\u7684\u8D85\u5E02\u3002", "\u8054\u7CFB\u793E\u533A\u4E86\u89E3\u9001\u83DC\u670D\u52A1", "\u5E2E\u8001\u4EBA\u6BD4\u8F83\u9644\u8FD1\u91C7\u8D2D\u8DEF\u7EBF"],
          ["\u8857\u5934\u52DF\u6350\u7BB1\u6CA1\u6709\u6807\u660E\u6536\u6B3E\u673A\u6784\uFF0C\u5FD7\u613F\u8005\u4E5F\u62FF\u4E0D\u51FA\u9879\u76EE\u8D44\u6599\u3002", "\u5148\u6838\u5B9E\u673A\u6784\u548C\u8D44\u91D1\u7528\u9014", "\u9009\u62E9\u6709\u516C\u5F00\u8BB0\u5F55\u7684\u6E20\u9053\u6350\u52A9"],
          ["\u5171\u4EAB\u82B1\u56ED\u7684\u6C34\u8D39\u8D85\u51FA\u9884\u7B97\uFF0C\u90E8\u5206\u5730\u5757\u7684\u6C34\u7BA1\u8FD8\u5728\u6F0F\u6C34\u3002", "\u7EC4\u7EC7\u68C0\u67E5\u6F0F\u70B9", "\u5546\u91CF\u6309\u9762\u79EF\u5206\u62C5\u6C34\u8D39"],
          ["\u90BB\u5C45\u6DF1\u591C\u7EC3\u7434\u5F71\u54CD\u4F11\u606F\uFF0C\u4F46\u97F3\u4E50\u8003\u8BD5\u5C31\u5728\u4E0B\u5468\u3002", "\u5546\u91CF\u7EC3\u4E60\u65F6\u6BB5\u548C\u9694\u97F3\u529E\u6CD5", "\u5148\u4E86\u89E3\u8003\u8BD5\u524D\u7684\u65F6\u95F4\u5B89\u6392"],
          ["\u793E\u533A\u65E7\u8863\u56DE\u6536\u6D3B\u52A8\u6536\u5230\u8BB8\u591A\u7834\u635F\u8863\u7269\uFF0C\u5206\u62E3\u4EBA\u5458\u5FD9\u4E0D\u8FC7\u6765\u3002", "\u5E2E\u5FD9\u6309\u53EF\u7528\u7A0B\u5EA6\u5206\u7C7B", "\u5236\u4F5C\u6E05\u695A\u7684\u6350\u8D60\u8BF4\u660E"],
          ["\u516C\u5171\u6CF3\u6C60\u589E\u8BBE\u513F\u7AE5\u65F6\u6BB5\uFF0C\u5E38\u5E74\u6668\u7EC3\u7684\u5C45\u6C11\u5E0C\u671B\u4FDD\u7559\u90E8\u5206\u6CF3\u9053\u3002", "\u53C2\u52A0\u8BA8\u8BBA\u63D0\u51FA\u5206\u65F6\u65B9\u6848", "\u8BB0\u5F55\u5404\u65F6\u6BB5\u7684\u5B9E\u9645\u4F7F\u7528\u91CF"],
          ["\u8857\u89D2\u4FEE\u978B\u644A\u7684\u5E08\u5085\u9000\u4F11\u4E86\uFF0C\u6A71\u7A97\u91CC\u7559\u4E0B\u6700\u540E\u4E00\u53CC\u8865\u597D\u7684\u65E7\u76AE\u978B\u3002"],
          ["\u793E\u533A\u83DC\u56ED\u6536\u83B7\u7B2C\u4E00\u6279\u756A\u8304\uFF0C\u5FD7\u613F\u8005\u628A\u591A\u4F59\u7684\u679C\u5B9E\u9001\u5230\u5171\u4EAB\u51B0\u7BB1\u3002"],
          ["\u65B0\u94FA\u7684\u4EBA\u884C\u9053\u52A0\u4E86\u76F2\u9053\uFF0C\u65BD\u5DE5\u4EBA\u5458\u8E72\u5728\u8DEF\u53E3\u68C0\u67E5\u8F6C\u5F2F\u5904\u7684\u8854\u63A5\u3002"],
          ["\u56FE\u4E66\u4EA4\u6362\u67B6\u4E0A\u51FA\u73B0\u4E00\u672C\u5939\u7740\u624B\u5199\u8BFB\u540E\u611F\u7684\u5C0F\u8BF4\uFF0C\u4E0B\u4E00\u4F4D\u8BFB\u8005\u53C8\u6DFB\u4E86\u4E00\u5F20\u7EB8\u6761\u3002"],
          ["\u505C\u6C34\u901A\u77E5\u8D34\u51FA\u540E\uFF0C\u90BB\u5C45\u4EEC\u628A\u5907\u7528\u6C34\u6876\u6446\u5728\u697C\u9053\uFF0C\u4E92\u76F8\u63D0\u9192\u53D6\u6C34\u65F6\u95F4\u3002"],
          ["\u6E05\u6668\u7684\u516C\u4EA4\u8F66\u4E0A\uFF0C\u53F8\u673A\u7B49\u4E00\u4F4D\u62C4\u6756\u4E58\u5BA2\u5750\u7A33\u540E\u624D\u7F13\u7F13\u9A76\u79BB\u7AD9\u53F0\u3002"],
          ["\u793E\u533A\u7535\u5F71\u591C\u642C\u51FA\u65E7\u6295\u5F71\u4EEA\uFF0C\u5B69\u5B50\u4EEC\u5728\u5E7F\u573A\u4E0A\u8FFD\u9010\u5149\u675F\u91CC\u7684\u98DE\u86FE\u3002"],
          ["\u66B4\u98CE\u96E8\u8FC7\u540E\uFF0C\u5C45\u6C11\u4E00\u8D77\u628A\u5012\u4E0B\u7684\u6811\u679D\u79FB\u5230\u8DEF\u8FB9\uFF0C\u7ED9\u6E05\u8FD0\u8F66\u7559\u51FA\u901A\u9053\u3002"],
          ["\u8857\u5E02\u6362\u4E86\u65B0\u7684\u906E\u96E8\u68DA\uFF0C\u644A\u8D29\u7EC8\u4E8E\u4E0D\u7528\u5728\u6BCF\u6B21\u4E0B\u96E8\u65F6\u62A2\u7740\u6536\u8D77\u7EB8\u7BB1\u3002"],
          ["\u516C\u5171\u7559\u8A00\u677F\u4E0A\u8D34\u7740\u5931\u7269\u62DB\u9886\uFF1A\u4E00\u53EA\u7EA2\u624B\u5957\uFF0C\u65C1\u8FB9\u753B\u4E86\u4E00\u53EA\u5C0F\u5C0F\u7684\u624B\u3002"]
        ]
      };
      const ranges = { childhood: [1, 13], education: [6, 25], career: [18, 70], family: [1, 95], love: [18, 75], health: [5, 100], society: [12, 100] };
      const seedThemes = { childhood: ["\u672A\u7ADF\u4E4B\u4E8B", [10, 25]], education: ["\u672A\u7ADF\u4E4B\u4E8B", [5, 15]], career: ["\u540D\u8A89", [10, 25]], family: ["\u4EBA\u60C5\u503A", [20, 40]], love: ["\u4EBA\u60C5\u503A", [5, 15]], health: ["\u5065\u5EB7\u503A", [2, 8]], society: ["\u540D\u8A89", [5, 15]] };
      const events = [];
      Object.entries(stories).forEach(([domain, rows]) => rows.forEach((row, i) => {
        const id = domain + "_" + i, e = { id, domain, ageLo: ranges[domain][0], ageHi: ranges[domain][1], weight: 1, text: row[0], effects: { h: i % 2 ? 1 : -1 } };
        if (domain === "career") e.cond = { employed: true };
        if (row.length > 1) {
          const [type, delay] = seedThemes[domain];
          e.choices = [{ id: id + "_a", text: row[1], effects: { so: 1, rs: 1 }, seed: { type, delay: delay.slice(), strength: 1 + i % 3 } }, { id: id + "_b", text: row[2], effects: { h: 1, sm: 1 } }];
        }
        if (domain === "family" && i < 2) {
          const who = i === 0 ? "father" : "mother";
          e.choices.forEach((c, j) => {
            c.memory = who;
            c.relEffect = { who, delta: j ? -3 : 4 };
          });
        }
        events.push(e);
      }));
      const choiceEffectsA = [{ so: 1, rs: 1 }, { sm: 1, rs: 1 }, { h: 1, so: 1 }];
      const choiceEffectsB = [{ h: 1, sm: 1 }, { hl: 1, h: 1 }, { so: 1, h: 1 }];
      function addNewStory(domain, row, i, id, era) {
        const e = { id, domain, ageLo: ranges[domain][0], ageHi: ranges[domain][1], weight: 1, text: row[0], effects: { h: i % 2 ? 1 : -1 } };
        if (domain === "career") e.cond = { employed: true };
        if (era) e.era = [era];
        if (row.length > 1) {
          const [type, delay] = seedThemes[domain];
          e.choices = [{ id: id + "_a", text: row[1], effects: { ...choiceEffectsA[i % 3] }, seed: { type, delay: delay.slice(), strength: 1 + i % 3 } }, { id: id + "_b", text: row[2], effects: { ...choiceEffectsB[i % 3] } }];
        }
        events.push(e);
      }
      const STORIES2 = {
        childhood: [
          ["\u6C99\u53D1\u5E95\u4E0B\u6EDA\u51FA\u4E00\u9897\u73BB\u7483\u5F39\u73E0\uFF0C\u91CC\u9762\u7684\u84DD\u8272\u82B1\u7EB9\u50CF\u4E00\u5C0F\u56E2\u706B\u3002", "\u8DB4\u4E0B\u4F38\u624B\u6361\u51FA\u6765", "\u7528\u5C3A\u5B50\u628A\u5F39\u73E0\u62E8\u5230\u5916\u9762"],
          ["\u6D17\u624B\u6C60\u592A\u9AD8\uFF0C{name}\u8E29\u7740\u5C0F\u677F\u51F3\u624D\u591F\u5230\u90A3\u5757\u67E0\u6AAC\u5473\u80A5\u7682\u3002", "\u628A\u677F\u51F3\u9760\u7A33\u518D\u6D17\u624B", "\u8BF7\u5BB6\u4EBA\u6276\u4F4F\u677F\u51F3"],
          ["\u5C0F\u96E8\u505C\u540E\uFF0C\u9662\u5B50\u91CC\u7684\u86AF\u8693\u722C\u5230\u4E86\u6C34\u6CE5\u5730\u4E0A\u3002", "\u7528\u6811\u53F6\u628A\u86AF\u8693\u9001\u56DE\u6CE5\u571F", "\u8E72\u5728\u65C1\u8FB9\u770B\u5B83\u6162\u6162\u722C"],
          ["\u79EF\u6728\u5854\u521A\u642D\u5230\u684C\u6CBF\u90A3\u4E48\u9AD8\uFF0C\u6700\u4E0B\u9762\u7684\u7EA2\u65B9\u5757\u7A81\u7136\u677E\u4E86\u3002", "\u6276\u4F4F\u5854\u8EAB\u6362\u6389\u7EA2\u65B9\u5757", "\u628A\u79EF\u6728\u63A8\u5012\u91CD\u65B0\u642D\u6865"],
          ["\u6258\u513F\u6240\u95E8\u53E3\u7684\u94C3\u94DB\u54CD\u4E86\uFF0C{name}\u8FD8\u6525\u7740\u6CA1\u5403\u5B8C\u7684\u534A\u5757\u997C\u5E72\u3002", "\u628A\u997C\u5E72\u4EA4\u7ED9\u5BB6\u4EBA\u6536\u597D", "\u5750\u5728\u95E8\u8FB9\u5403\u5B8C\u518D\u8FDB\u53BB"],
          ["\u9633\u53F0\u4E0A\u7684\u5C0F\u756A\u8304\u88C2\u4E86\u53E3\uFF0C\u9732\u51FA\u6E7F\u6F09\u6F09\u7684\u7C7D\u3002", "\u8BF7\u5BB6\u4EBA\u4E00\u8D77\u6458\u4E0B\u6765", "\u7ED9\u82B1\u76C6\u632A\u5230\u907F\u96E8\u5904"],
          ["\u90BB\u5EA7\u7684\u5C0F\u670B\u53CB\u628A\u6C34\u5F69\u6D12\u5728\u753B\u7EB8\u4E0A\uFF0C\u4E00\u7247\u7EFF\u8272\u6F2B\u8FC7\u4E86\u5C4B\u9876\u3002", "\u9012\u8FC7\u53BB\u4E00\u5F20\u5438\u6C34\u7EB8", "\u966A\u5BF9\u65B9\u628A\u7EFF\u6E0D\u753B\u6210\u6811\u6797"],
          ["\u6ED1\u68AF\u4E0B\u65B9\u79EF\u4E86\u4E00\u5C0F\u644A\u6C34\uFF0C\u6392\u961F\u7684\u5B69\u5B50\u90FD\u505C\u4F4F\u4E86\u811A\u3002", "\u7ED5\u5230\u53E6\u4E00\u4FA7\u73A9\u79CB\u5343", "\u627E\u7BA1\u7406\u5458\u8BF4\u6ED1\u68AF\u4E0B\u9762\u6709\u6C34"],
          ["\u5BB6\u4EBA\u5305\u997A\u5B50\u65F6\u5269\u4E0B\u4E00\u5C0F\u56E2\u9762\uFF0C{name}\u628A\u5B83\u63C9\u6210\u4E86\u523A\u732C\u3002", "\u7528\u7B77\u5B50\u7ED9\u523A\u732C\u624E\u51FA\u773C\u775B", "\u628A\u9762\u56E2\u653E\u56DE\u76C6\u91CC\u518D\u63C9"],
          ["\u7ED8\u672C\u91CC\u5939\u7740\u4E00\u6839\u7FBD\u6BDB\uFF0C\u7FFB\u9875\u65F6\u8F7B\u8F7B\u98D8\u5230\u4E86\u5730\u6BEF\u4E0A\u3002", "\u628A\u7FBD\u6BDB\u5939\u56DE\u4E66\u91CC", "\u62FF\u7EB8\u76D2\u7ED9\u7FBD\u6BDB\u505A\u4E2A\u5BB6"],
          ["\u5348\u540E\u7684\u8749\u58F0\u5F88\u54CD\uFF0C\u5976\u5976\u7528\u84B2\u6247\u8D76\u8D70\u843D\u5728\u897F\u74DC\u4E0A\u7684\u82CD\u8747\u3002", "\u7ED9\u5976\u5976\u642C\u6765\u5C0F\u51F3", "\u628A\u897F\u74DC\u76AE\u9001\u8FDB\u53A8\u4F59\u6876"],
          ["\u65B0\u96E8\u9774\u8E29\u8FC7\u6D45\u6C34\u5751\uFF0C\u88E4\u811A\u6E85\u4E0A\u4E86\u51E0\u9897\u6CE5\u70B9\u3002", "\u7AD9\u5728\u5C4B\u5916\u64E6\u5E72\u51C0\u9774\u5B50", "\u56DE\u5C4B\u6362\u4E00\u6761\u5E72\u88E4\u5B50"],
          ["\u73A9\u5177\u706B\u8F66\u5C11\u4E86\u4E00\u8282\u8F66\u53A2\uFF0C\u8F68\u9053\u7ED5\u5230\u5E8A\u8FB9\u5C31\u65AD\u4E86\u3002", "\u5728\u5E8A\u5E95\u627E\u627E\u8F66\u53A2", "\u7528\u7EB8\u76D2\u505A\u4E00\u8282\u8D27\u8F66"],
          ["\u5E7C\u513F\u56ED\u7684\u79CD\u690D\u676F\u91CC\u5192\u51FA\u8C46\u82BD\uFF0C\u767D\u8272\u7684\u6839\u8D34\u7740\u676F\u58C1\u5F80\u4E0B\u957F\u3002", "\u5728\u676F\u58C1\u753B\u4E0A\u4ECA\u5929\u7684\u9AD8\u5EA6", "\u7ED9\u8C46\u82BD\u632A\u4E2A\u6709\u5149\u7684\u4F4D\u7F6E"],
          ["{name}\u7B2C\u4E00\u6B21\u5265\u6A58\u5B50\uFF0C\u6307\u7532\u7F1D\u91CC\u6CBE\u6EE1\u4E86\u6E05\u9999\u7684\u6C41\u6C34\u3002", "\u63B0\u4E00\u74E3\u9012\u7ED9\u65C1\u8FB9\u7684\u4EBA", "\u628A\u6A58\u76AE\u653E\u5230\u76D8\u5B50\u91CC"],
          ["\u5C0F\u4F19\u4F34\u7684\u7EB8\u5E3D\u88AB\u98CE\u5439\u8FDB\u82B1\u575B\uFF0C\u5E3D\u6A90\u6CBE\u4E0A\u4E86\u6CE5\u3002", "\u8BF7\u56ED\u4E01\u5E2E\u5FD9\u53D6\u51FA\u6765", "\u7528\u62A5\u7EB8\u6298\u4E00\u9876\u65B0\u7684"],
          ["\u5BB6\u91CC\u7684\u732B\u8DF3\u4E0A\u7434\u51F3\uFF0C\u5C3E\u5DF4\u626B\u51FA\u4E00\u4E32\u4E0D\u6210\u8C03\u7684\u58F0\u97F3\u3002", "\u8F7B\u8F7B\u62B1\u732B\u79BB\u5F00\u7434\u51F3", "\u5750\u8FDC\u4E9B\u542C\u5B83\u8E29\u7434\u952E"],
          ["\u6349\u8FF7\u85CF\u65F6\uFF0C\u8863\u67DC\u95E8\u7F1D\u9732\u51FA\u4E86\u540C\u4F34\u7684\u4E00\u53EA\u7EA2\u889C\u5B50\u3002", "\u5047\u88C5\u6CA1\u770B\u89C1\u7EE7\u7EED\u627E", "\u8F7B\u6572\u67DC\u95E8\u8BF7\u540C\u4F34\u51FA\u6765"],
          ["\u4E00\u5757\u62FC\u56FE\u600E\u4E48\u4E5F\u585E\u4E0D\u8FDB\u7F3A\u53E3\uFF0C\u80CC\u9762\u5374\u753B\u7740\u53E6\u4E00\u5E45\u56FE\u6848\u3002", "\u7FFB\u5230\u80CC\u9762\u91CD\u65B0\u8BD5", "\u628A\u8FB9\u6846\u62FC\u597D\u518D\u627E\u4F4D\u7F6E"],
          ["\u65E9\u9910\u7684\u714E\u86CB\u8FB9\u7F18\u5377\u8D77\u6765\uFF0C\u50CF\u4E00\u9876\u6B6A\u659C\u7684\u5C0F\u5E3D\u5B50\u3002", "\u7528\u9762\u5305\u8638\u86CB\u9EC4", "\u628A\u86CB\u5207\u6210\u5C0F\u5757\u6162\u6162\u5403"],
          ["\u624B\u5DE5\u8BFE\u7684\u80F6\u6C34\u5835\u4F4F\u4E86\u74F6\u53E3\uFF0C\u4EAE\u7247\u7C98\u5728{name}\u7684\u624B\u80CC\u4E0A\u3002", "\u8BF7\u8001\u5E08\u5E2E\u5FD9\u758F\u901A\u74F6\u5634", "\u5148\u7528\u6E7F\u5E03\u64E6\u6389\u4EAE\u7247"],
          ["\u9662\u95E8\u5916\u6709\u4E2A\u5356\u7CD6\u753B\u7684\u644A\u5B50\uFF0C\u94DC\u52FA\u5728\u94C1\u677F\u4E0A\u62C9\u51FA\u7EC6\u7EC6\u7684\u7EBF\u3002", "\u6311\u4E00\u53EA\u5C0F\u5154\u7CD6\u753B", "\u7AD9\u5728\u4E00\u65C1\u770B\u5E08\u5085\u753B\u9F99"],
          ["\u5F1F\u5F1F\u7684\u6C14\u7403\u6F0F\u4E86\u6C14\uFF0C\u6A61\u76AE\u5634\u53D1\u51FA\u7EC6\u957F\u7684\u54E8\u58F0\u3002", "\u5E2E\u4ED6\u628A\u6C14\u7403\u53E3\u624E\u7D27", "\u966A\u4ED6\u628A\u762A\u6C14\u7403\u753B\u6210\u9B3C\u8138"],
          ["\u5B66\u6821\u64CD\u573A\u8FB9\u7684\u69D0\u82B1\u843D\u4E86\u4E00\u5730\uFF0C\u978B\u5E95\u5E26\u56DE\u51E0\u7247\u6DE1\u9EC4\u8272\u82B1\u74E3\u3002", "\u6361\u4E00\u6735\u5939\u8FDB\u672C\u5B50", "\u628A\u978B\u5E95\u7684\u82B1\u74E3\u7559\u5728\u6811\u4E0B"],
          ["\u7B2C\u4E00\u6B21\u5750\u6E21\u8239\uFF0C\u6551\u751F\u8863\u7684\u5E26\u5B50\u5782\u5230\u4E86{name}\u7684\u819D\u76D6\u3002", "\u8BF7\u8239\u5458\u8C03\u77ED\u5E26\u5B50", "\u5750\u5728\u5BB6\u4EBA\u65C1\u8FB9\u770B\u6C34\u9762"],
          ["\u8721\u7B14\u76D2\u91CC\u53EA\u5269\u534A\u622A\u767D\u8272\uFF0C\u6DF1\u8272\u7EB8\u4E0A\u5374\u6B63\u597D\u9700\u8981\u753B\u6708\u4EAE\u3002", "\u7528\u4FA7\u9762\u8F7B\u8F7B\u6D82\u51FA\u6708\u4EAE", "\u526A\u4E00\u7247\u767D\u7EB8\u8D34\u4E0A\u53BB"],
          ["\u90BB\u5BB6\u5B69\u5B50\u5E26\u6765\u4E00\u628A\u5C0F\u94F2\u5B50\uFF0C\u60F3\u5728\u6811\u4E0B\u6316\u4E00\u6761\u6C34\u6E20\u3002", "\u4E00\u8D77\u89C4\u5212\u6C34\u6E20\u7684\u51FA\u53E3", "\u5148\u95EE\u5927\u4EBA\u54EA\u91CC\u53EF\u4EE5\u6316"],
          ["\u98CE\u4ECE\u7EB1\u7A97\u7F1D\u91CC\u94BB\u8FDB\u6765\uFF0C\u5439\u52A8\u4E86\u5E8A\u5934\u7684\u7EB8\u9E64\u3002", "\u628A\u7EB8\u9E64\u6302\u5230\u66F4\u9AD8\u7684\u5730\u65B9", "\u5173\u5C0F\u7A97\u6237\u7EE7\u7EED\u7761\u89C9"],
          ["\u5C0F\u5356\u90E8\u95E8\u53E3\u7684\u51B0\u67DC\u5192\u7740\u767D\u96FE\uFF0C{name}\u624B\u91CC\u7684\u786C\u5E01\u53EA\u591F\u4E70\u4E00\u6839\u51B0\u68CD\u3002", "\u9009\u4E00\u6839\u7EA2\u8C46\u51B0\u68CD", "\u4E70\u4E24\u9897\u7CD6\u7559\u4E00\u9897\u7ED9\u670B\u53CB"],
          ["\u64CD\u573A\u63A5\u529B\u65F6\u978B\u5B50\u8DD1\u6389\u4E86\u4E00\u53EA\uFF0C\u540E\u9762\u7684\u540C\u5B66\u6B63\u4E3E\u7740\u63A5\u529B\u68D2\u8D76\u6765\u3002", "\u7A7F\u597D\u978B\u518D\u63A5\u68D2", "\u5148\u63A5\u8FC7\u68D2\u8D70\u5230\u8DD1\u9053\u8FB9"],
          ["\u7A97\u53F0\u4E0A\u7684\u94DC\u94C3\u88AB\u98CE\u5439\u54CD\uFF0C\u5348\u7761\u7684\u5E03\u718A\u4ECE\u6795\u5934\u8FB9\u6ED1\u5230\u4E86\u5730\u4E0A\u3002"],
          ["\u5C0F\u5DF7\u91CC\u7684\u7406\u53D1\u5E97\u5347\u8D77\u513F\u7AE5\u5EA7\u6905\uFF0C\u955C\u5B50\u91CC\u7684{name}\u56F4\u7740\u4E00\u5757\u84DD\u82B1\u5E03\u3002"],
          ["\u5916\u5957\u53E3\u888B\u91CC\u85CF\u7740\u534A\u7247\u997C\u5E72\uFF0C\u6D17\u8863\u670D\u65F6\u53D8\u6210\u4E86\u4E00\u56E2\u8F6F\u5C51\u3002"],
          ["\u5927\u4EBA\u667E\u6652\u7684\u88AB\u5355\u5782\u4E0B\u6765\uFF0C\u9662\u5B50\u91CC\u591A\u51FA\u4E00\u6761\u4F1A\u98D8\u52A8\u7684\u767D\u8272\u96A7\u9053\u3002"],
          ["\u5C0F\u9E2D\u5B50\u4ECE\u6C60\u5858\u8FB9\u6447\u6447\u6446\u6446\u8D70\u8FC7\uFF0C\u811A\u5370\u7559\u5728\u65B0\u94FA\u7684\u6E7F\u6C99\u4E0A\u3002"],
          ["\u751F\u65E5\u793C\u7269\u7684\u5305\u88C5\u7EB8\u4E0A\u6709\u94F6\u661F\u661F\uFF0C{name}\u628A\u6700\u5B8C\u6574\u7684\u4E00\u89D2\u538B\u8FDB\u4E66\u91CC\u3002"],
          ["\u516C\u4EA4\u8F66\u9A76\u8FC7\u96A7\u9053\uFF0C\u8F66\u7A97\u6620\u51FA\u4E00\u5F20\u8D34\u7740\u521B\u53EF\u8D34\u7684\u5C0F\u8138\u3002"],
          ["\u5348\u996D\u7684\u7D2B\u83DC\u6C64\u91CC\u6F02\u7740\u86CB\u82B1\uFF0C\u52FA\u5B50\u78B0\u5230\u7897\u6CBF\u53D1\u51FA\u6E05\u8106\u7684\u58F0\u97F3\u3002"],
          ["\u5C0F\u670B\u53CB\u4EEC\u56F4\u7740\u6C34\u9F99\u5934\u6D17\u753B\u7B14\uFF0C\u6C34\u6C60\u91CC\u6D41\u8FC7\u4E00\u6761\u6DE1\u7D2B\u8272\u7684\u6C34\u3002"],
          ["\u95E8\u53E3\u7684\u5730\u57AB\u5377\u8D77\u4E00\u4E2A\u89D2\uFF0C\u5BB6\u91CC\u7684\u5C0F\u72D7\u603B\u7231\u628A\u9F3B\u5B50\u94BB\u8FDB\u53BB\u3002"],
          ["\u591C\u91CC\u542C\u89C1\u706B\u8F66\u9E23\u7B1B\uFF0C{name}\u6570\u7740\u58F0\u97F3\u6D88\u5931\u524D\u7ECF\u8FC7\u7684\u51E0\u79D2\u949F\u3002"],
          ["\u5C0F\u624B\u5957\u7684\u4E24\u53EA\u62C7\u6307\u90FD\u5411\u5916\u7FD8\uFF0C\u6652\u5E72\u540E\u5728\u7EF3\u5B50\u4E0A\u8F7B\u8F7B\u6447\u6643\u3002"],
          ["\u83DC\u5E02\u573A\u7684\u9C7C\u7F38\u5192\u7740\u6C14\u6CE1\uFF0C\u4E00\u6761\u91D1\u9C7C\u8EB2\u5728\u5851\u6599\u6C34\u8349\u540E\u9762\u3002"],
          ["\u8D70\u5ECA\u5C3D\u5934\u4F20\u6765\u94A2\u7434\u7EC3\u4E60\u58F0\uFF0C\u6709\u4E2A\u97F3\u603B\u662F\u6BD4\u524D\u9762\u7684\u6162\u534A\u62CD\u3002"],
          ["\u7B2C\u4E00\u6B21\u81EA\u5DF1\u6263\u4E0A\u5927\u8863\u6263\u5B50\uFF0C\u6700\u4E0B\u9762\u7684\u4E00\u9897\u5374\u6263\u8FDB\u4E86\u9694\u58C1\u7684\u6263\u773C\u3002"],
          ["\u77F3\u9636\u7F1D\u91CC\u957F\u51FA\u4E00\u682A\u5C0F\u8349\uFF0C\u53F6\u5C16\u9876\u7740\u4E00\u7C92\u6CA1\u6709\u5316\u5F00\u7684\u96EA\u3002"],
          ["\u7761\u524D\u6545\u4E8B\u8BB2\u5230\u4E00\u534A\uFF0C\u53F0\u706F\u7F69\u4E0A\u505C\u4E86\u4E00\u53EA\u4E0D\u80AF\u98DE\u8D70\u7684\u86FE\u5B50\u3002"],
          ["\u6E38\u6CF3\u6C60\u8FB9\u7684\u5C0F\u62D6\u978B\u6446\u6210\u4E00\u6392\uFF0C\u5176\u4E2D\u4E00\u53EA\u978B\u9762\u753B\u7740\u9EC4\u8272\u95EA\u7535\u3002"],
          ["\u4E00\u5F20\u8D34\u7EB8\u8D34\u6B6A\u5728\u6C34\u58F6\u4E0A\uFF0C\u8FB9\u7F18\u7FD8\u8D77\u6765\u50CF\u5C0F\u5C0F\u7684\u5C4B\u6A90\u3002"],
          ["\u65E9\u6668\u7684\u7CA5\u7897\u8FB9\u653E\u7740\u5265\u597D\u7684\u9E4C\u9E51\u86CB\uFF0C\u86CB\u58F3\u8FD8\u7559\u5728\u684C\u89D2\u7684\u5C0F\u789F\u91CC\u3002"],
          ["\u79CB\u5343\u8361\u5230\u6700\u9AD8\u5904\u65F6\uFF0C{name}\u770B\u89C1\u56F4\u5899\u5916\u7684\u667E\u8863\u7EF3\u4E0A\u505C\u7740\u9EBB\u96C0\u3002"],
          ["\u7EB8\u7BB1\u505A\u7684\u5C0F\u623F\u5B50\u5F00\u4E86\u4E24\u6247\u7A97\uFF0C\u4E0B\u5348\u7684\u9633\u5149\u4ECE\u5176\u4E2D\u4E00\u6247\u7167\u8FDB\u6765\u3002"],
          ["\u5BB6\u4EBA\u628A\u6BDB\u7EBF\u56E2\u653E\u8FDB\u7BEE\u5B50\uFF0C{name}\u53D1\u73B0\u7EBF\u5934\u4E00\u8DEF\u6EDA\u5230\u4E86\u95E8\u69DB\u8FB9\u3002"],
          ["\u6E38\u4E50\u573A\u7684\u65CB\u8F6C\u6728\u9A6C\u505C\u4E0B\u540E\uFF0C\u8033\u8FB9\u7684\u97F3\u4E50\u8FD8\u50CF\u5728\u6162\u6162\u8F6C\u5708\u3002"],
          ["\u96E8\u540E\u7684\u64CD\u573A\u6709\u80A1\u6CE5\u571F\u5473\uFF0C\u7403\u95E8\u7F51\u4E0A\u6302\u7740\u4E00\u4E32\u7EC6\u5C0F\u7684\u6C34\u73E0\u3002"]
        ],
        education: [
          ["\u7EC3\u5B57\u672C\u88AB\u58A8\u6C34\u6D07\u900F\u4E00\u9875\uFF0C\u80CC\u9762\u7684\u7530\u5B57\u683C\u4E5F\u591A\u4E86\u4E00\u4E2A\u9ED1\u70B9\u3002", "\u57AB\u4E00\u5F20\u65E7\u62A5\u7EB8\u7EE7\u7EED\u5199", "\u6362\u652F\u51FA\u58A8\u5C11\u7684\u7B14\u7EC3\u4E60"],
          ["\u81EA\u7136\u8BFE\u5E26\u56DE\u7684\u53F6\u7247\u5377\u8D77\u4E86\u8FB9\uFF0C\u4F5C\u4E1A\u8981\u6C42\u8BB0\u5F55\u5B83\u7684\u53F6\u8109\u3002", "\u5939\u8FDB\u539A\u4E66\u538B\u5E73\u518D\u89C2\u5BDF", "\u7528\u94C5\u7B14\u62D3\u5370\u4ECD\u5E73\u5C55\u7684\u90E8\u5206"],
          ["\u9ED1\u677F\u4E0A\u7684\u9664\u6CD5\u9898\u6284\u6F0F\u4E86\u4E00\u4F4D\u6570\uFF0C{name}\u7B97\u51FA\u7684\u4F59\u6570\u6BD4\u9664\u6570\u8FD8\u5927\u3002", "\u8BF7\u540C\u684C\u6838\u5BF9\u9898\u76EE", "\u56DE\u5230\u9ED1\u677F\u524D\u91CD\u65B0\u6284\u5199"],
          ["\u6821\u8F66\u665A\u5230\u4E86\u5341\u5206\u949F\uFF0C\u7AD9\u53F0\u4E0A\u51E0\u4E2A\u5B66\u751F\u7528\u4E66\u5305\u6321\u7740\u659C\u96E8\u3002", "\u5F80\u68DA\u91CC\u632A\u51FA\u4F4D\u7F6E\u7ED9\u4F4E\u5E74\u7EA7\u5B66\u751F", "\u7ED9\u5BB6\u4EBA\u53D1\u6D88\u606F\u8BF4\u660E\u665A\u5230"],
          ["\u5408\u5531\u6392\u7EC3\u65F6\uFF0C\u8C31\u5B50\u88AB\u98CE\u7FFB\u5230\u6700\u540E\u4E00\u9875\uFF0C\u94A2\u7434\u4F34\u594F\u5DF2\u7ECF\u5F00\u59CB\u3002", "\u6309\u6307\u6325\u7684\u624B\u52BF\u63A5\u7740\u5531", "\u8F7B\u58F0\u8BF7\u65C1\u8FB9\u7684\u4EBA\u6307\u9875\u7801"],
          ["\u5B9E\u9A8C\u8BFE\u7684\u91CF\u7B52\u523B\u5EA6\u592A\u5BC6\uFF0C\u4E24\u4F4D\u7EC4\u5458\u8BFB\u51FA\u4E86\u4E0D\u540C\u7684\u6C34\u4F4D\u3002", "\u628A\u91CF\u7B52\u653E\u5E73\u540E\u9F50\u773C\u8BFB\u53D6", "\u8BF7\u8001\u5E08\u68C0\u67E5\u8BFB\u6570\u65B9\u6CD5"],
          ["\u8BFE\u672C\u501F\u7ED9\u540C\u5B66\u4E00\u5468\u540E\u8FD8\u56DE\u6765\uFF0C\u5C01\u9762\u591A\u4E86\u4E00\u9053\u6298\u75D5\u3002", "\u548C\u540C\u5B66\u5546\u91CF\u5305\u4E2A\u4E66\u76AE", "\u628A\u6298\u89D2\u538B\u5E73\u5E76\u5199\u4E0A\u540D\u5B57"],
          ["\u98DF\u5802\u961F\u4F0D\u6392\u5230\u697C\u68AF\u53E3\uFF0C\u5348\u4F11\u524D\u7684\u793E\u56E2\u62A5\u540D\u53EA\u5269\u51E0\u5206\u949F\u3002", "\u5148\u53BB\u767B\u8BB0\u518D\u56DE\u6765\u5403\u996D", "\u8BF7\u793E\u56E2\u8D1F\u8D23\u4EBA\u7559\u4E00\u5F20\u62A5\u540D\u8868"],
          ["\u5730\u56FE\u8BFE\u4E0A\u627E\u4E0D\u5230\u4E00\u6761\u6CB3\u7684\u6E90\u5934\uFF0C\u56FE\u4F8B\u85CF\u5728\u7EB8\u5F20\u7684\u6298\u7F1D\u91CC\u3002", "\u5C55\u5F00\u5730\u56FE\u67E5\u627E\u56FE\u4F8B", "\u6CBF\u6CB3\u9053\u9006\u5411\u8FFD\u5230\u5C71\u5730"],
          ["\u5C0F\u7EC4\u5C55\u793A\u7684\u6295\u5F71\u7A81\u7136\u5931\u7075\uFF0C\u6253\u5370\u7A3F\u53EA\u6709\u4E24\u4EFD\u3002", "\u7528\u767D\u677F\u753B\u51FA\u4E3B\u8981\u56FE\u8868", "\u628A\u6253\u5370\u7A3F\u4F20\u7ED9\u524D\u6392\u8F6E\u6D41\u770B"],
          ["\u4F5C\u6587\u6279\u6CE8\u5199\u7740\u201C\u8FD9\u91CC\u518D\u8BF4\u6E05\u695A\u201D\uFF0C\u7EA2\u5708\u5708\u4F4F\u4E86\u4E00\u53E5\u5306\u5FD9\u7684\u7ED3\u5C3E\u3002", "\u8865\u5199\u4EBA\u7269\u79BB\u5F00\u7684\u52A8\u4F5C", "\u8BFB\u7ED9\u540C\u684C\u542C\u5E76\u8BF7\u4ED6\u6307\u51FA\u7591\u95EE"],
          ["\u4F53\u80B2\u8BFE\u8DF3\u7EF3\u8BA1\u6570\u603B\u5BF9\u4E0D\u4E0A\uFF0C\u7EF3\u67C4\u4E0A\u7684\u80F6\u5E26\u5DF2\u7ECF\u677E\u5F00\u3002", "\u91CD\u65B0\u7F20\u7D27\u7EF3\u67C4\u518D\u7EC3", "\u8BF7\u540C\u4F34\u5E2E\u5FD9\u8BA1\u6570"],
          ["\u56FE\u4E66\u9986\u7684\u5DE5\u5177\u4E66\u4E0D\u80FD\u5916\u501F\uFF0C{name}\u9700\u8981\u5176\u4E2D\u4E00\u5F20\u53E4\u5EFA\u7B51\u5256\u9762\u56FE\u3002", "\u5728\u9986\u5185\u63CF\u753B\u5256\u9762\u5E76\u6807\u6CE8\u51FA\u5904", "\u8BE2\u95EE\u5DE5\u4F5C\u4EBA\u5458\u80FD\u5426\u62CD\u7167"],
          ["\u8001\u5E08\u53D1\u56DE\u7684\u8BD5\u5377\u5C11\u7B97\u4E86\u4E00\u9053\u9898\u7684\u5206\u6570\uFF0C\u65C1\u8FB9\u7684\u540C\u5B66\u50AC\u7740\u53BB\u64CD\u573A\u3002", "\u62FF\u8BD5\u5377\u8BF7\u8001\u5E08\u6838\u5BF9", "\u5728\u8BFE\u540E\u5E26\u7740\u8BD5\u5377\u53BB\u529E\u516C\u5BA4"],
          ["\u5B66\u6821\u82B1\u5703\u91CC\u7684\u690D\u7269\u6807\u7B7E\u88AB\u96E8\u6CE1\u8F6F\uFF0C\u751F\u7269\u8BFE\u8FD8\u8981\u7EE7\u7EED\u89C2\u5BDF\u4E00\u6708\u3002", "\u7528\u94C5\u7B14\u91CD\u5199\u5E76\u5957\u4E0A\u900F\u660E\u888B", "\u5728\u89C2\u5BDF\u518C\u91CC\u753B\u51FA\u6BCF\u682A\u7684\u4F4D\u7F6E"],
          ["\u7B2C\u4E00\u6B21\u4F4F\u6821\uFF0C\u5BBF\u820D\u7184\u706F\u540E\u4ECD\u6709\u4EBA\u5728\u53F0\u706F\u4E0B\u6574\u7406\u660E\u5929\u7684\u8BB2\u4E49\u3002", "\u548C\u5BA4\u53CB\u5546\u91CF\u706F\u5149\u671D\u5411", "\u628A\u81EA\u5DF1\u7684\u8D44\u6599\u62FF\u5230\u516C\u5171\u81EA\u4E60\u5BA4"],
          ["\u8BFE\u7A0B\u8868\u91CC\u4E24\u95E8\u9009\u4FEE\u8BFE\u649E\u4E86\u65F6\u95F4\uFF0C\u4E00\u95E8\u6709\u7530\u91CE\u8C03\u67E5\uFF0C\u4E00\u95E8\u6559\u7248\u753B\u3002", "\u53C2\u52A0\u4E24\u95E8\u8BFE\u7684\u8BD5\u542C\u518D\u51B3\u5B9A", "\u5411\u4EFB\u8BFE\u8001\u5E08\u8BE2\u95EE\u4F5C\u4E1A\u5B89\u6392"],
          ["\u82F1\u8BED\u542C\u529B\u91CC\u7684\u5730\u540D\u6CA1\u542C\u6E05\uFF0C\u5F55\u97F3\u7ED3\u675F\u540E\u7B54\u9898\u5361\u8FD8\u7A7A\u7740\u4E00\u683C\u3002", "\u6839\u636E\u4E0A\u4E0B\u6587\u5199\u4E0B\u542C\u5230\u7684\u97F3\u8282", "\u8BFE\u540E\u67E5\u5F55\u97F3\u6587\u672C\u6838\u5BF9"],
          ["\u6BD5\u4E1A\u9879\u76EE\u9700\u8981\u91C7\u8BBF\u5E97\u4E3B\uFF0C\u9884\u7EA6\u597D\u7684\u9762\u5305\u5E97\u5374\u4E34\u65F6\u505C\u4E1A\u7EF4\u4FEE\u3002", "\u8054\u7CFB\u5E97\u4E3B\u6539\u7EA6\u5F00\u95E8\u540E\u7684\u65F6\u95F4", "\u6574\u7406\u5DF2\u6709\u91C7\u8BBF\u8BB0\u5F55\u8865\u5145\u95EE\u9898"],
          ["\u8003\u8BD5\u524D\u591C\u5BBF\u820D\u697C\u505C\u6C34\uFF0C\u6C34\u623F\u95E8\u4E0A\u8D34\u7740\u7EF4\u4FEE\u901A\u77E5\u3002", "\u5230\u697C\u4E0B\u53D6\u5907\u7528\u996E\u7528\u6C34", "\u548C\u5BA4\u53CB\u8C03\u6574\u6D17\u6F31\u65F6\u95F4"],
          ["\u8BB2\u5EA7\u63D0\u95EE\u73AF\u8282\u5B89\u9759\u4E0B\u6765\uFF0C{name}\u7B14\u8BB0\u672C\u4E0A\u5199\u7740\u4E00\u4E2A\u5173\u4E8E\u6837\u672C\u6765\u6E90\u7684\u7591\u95EE\u3002", "\u4E3E\u624B\u8BE2\u95EE\u6837\u672C\u5982\u4F55\u9009\u53D6", "\u8BB2\u5EA7\u540E\u62FF\u7B14\u8BB0\u5411\u4E3B\u8BB2\u4EBA\u8BF7\u6559"],
          ["\u5B9E\u4E60\u7533\u8BF7\u8868\u8981\u6C42\u586B\u5199\u4F5C\u54C1\u94FE\u63A5\uFF0C\u65E7\u7F51\u9875\u4E0A\u7684\u56FE\u7247\u5DF2\u7ECF\u5931\u6548\u3002", "\u91CD\u65B0\u4E0A\u4F20\u4F5C\u54C1\u5E76\u68C0\u67E5\u94FE\u63A5", "\u6311\u9009\u7EB8\u8D28\u4F5C\u54C1\u51C6\u5907\u9762\u8BD5\u65F6\u5C55\u793A"],
          ["\u9676\u827A\u8BFE\u70E7\u51FA\u7684\u676F\u5B50\u5E95\u90E8\u4E0D\u5E73\uFF0C\u5728\u684C\u9762\u4E0A\u8F7B\u8F7B\u6253\u8F6C\u3002", "\u8BF7\u8001\u5E08\u6307\u5BFC\u6253\u78E8\u676F\u5E95", "\u8BB0\u4E0B\u6536\u7F29\u60C5\u51B5\u91CD\u505A\u4E00\u4E2A\u676F\u5B50"],
          ["\u6821\u56ED\u62A5\u7EB8\u622A\u7A3F\u524D\uFF0C\u53D7\u8BBF\u8005\u8981\u6C42\u6838\u5BF9\u81EA\u5DF1\u8BF4\u8FC7\u7684\u8BDD\u3002", "\u628A\u76F8\u5173\u5F15\u8BED\u53D1\u7ED9\u53D7\u8BBF\u8005\u786E\u8BA4", "\u6838\u5BF9\u5F55\u97F3\u5E76\u8BF4\u660E\u6587\u7AE0\u7684\u622A\u7A3F\u65F6\u95F4"],
          ["\u6570\u5B66\u7ADE\u8D5B\u7EC3\u4E60\u9898\u6709\u4E24\u79CD\u89E3\u6CD5\uFF0C\u8349\u7A3F\u7EB8\u4E0A\u753B\u6EE1\u4E86\u4E92\u76F8\u4EA4\u53C9\u7684\u7BAD\u5934\u3002", "\u628A\u8F83\u77ED\u7684\u8BC1\u660E\u8A8A\u5199\u6E05\u695A", "\u5E26\u7740\u4E24\u79CD\u89E3\u6CD5\u8BF7\u6559\u8001\u5E08"],
          ["\u8FD4\u6821\u9014\u4E2D\u706B\u8F66\u665A\u70B9\uFF0C\u660E\u5929\u8981\u4EA4\u7684\u6A21\u578B\u8FD8\u88C5\u5728\u884C\u674E\u67B6\u4E0A\u7684\u7EB8\u7BB1\u91CC\u3002", "\u8054\u7CFB\u7EC4\u5458\u8BF4\u660E\u62B5\u8FBE\u65F6\u95F4", "\u5728\u5EA7\u4F4D\u4E0A\u6574\u7406\u5C55\u793A\u7A3F"],
          ["\u8BFE\u5802\u8FA9\u8BBA\u62BD\u5230\u4E0D\u719F\u6089\u7684\u7ACB\u573A\uFF0C\u8D44\u6599\u5361\u4E0A\u53EA\u6709\u51E0\u6761\u5E74\u4EFD\u548C\u6570\u5B57\u3002", "\u53BB\u56FE\u4E66\u9986\u67E5\u539F\u59CB\u8D44\u6599", "\u548C\u961F\u53CB\u5206\u5DE5\u5BFB\u627E\u53CD\u4F8B"],
          ["\u6444\u5F71\u4F5C\u4E1A\u62CD\u6444\u7684\u5E95\u7247\u66DD\u5149\u4E0D\u8DB3\uFF0C\u6697\u623F\u91CC\u663E\u51FA\u7684\u8F6E\u5ED3\u5F88\u6D45\u3002", "\u8C03\u6574\u653E\u5927\u673A\u66DD\u5149\u65F6\u95F4\u518D\u8BD5", "\u5E26\u5E95\u7247\u8BF7\u8001\u5E08\u5224\u65AD\u539F\u56E0"],
          ["\u6BD5\u4E1A\u5178\u793C\u7684\u793C\u670D\u8896\u53E3\u592A\u957F\uFF0C\u501F\u6765\u7684\u522B\u9488\u653E\u5728\u5E8A\u5934\u3002", "\u628A\u8896\u53E3\u5411\u5185\u6298\u597D\u56FA\u5B9A", "\u53BB\u501F\u8863\u5904\u6362\u4E00\u4EF6\u5C3A\u5BF8\u5408\u9002\u7684"],
          ["\u65B0\u5B66\u671F\u5EA7\u4F4D\u6392\u5728\u7A97\u8FB9\uFF0C\u5348\u540E\u7684\u53CD\u5149\u6070\u597D\u843D\u5728\u6295\u5F71\u5E55\u7684\u4E00\u89D2\u3002", "\u8BFE\u524D\u62C9\u597D\u7A97\u5E18", "\u5411\u8001\u5E08\u63D0\u51FA\u8C03\u6574\u6295\u5F71\u4F4D\u7F6E"],
          ["\u94C5\u7B14\u76D2\u91CC\u7684\u4E00\u5C0F\u6BB5\u6A61\u76AE\u88AB\u524A\u6210\u4E86\u8239\u5F62\uFF0C\u65C1\u8FB9\u8EBA\u7740\u51E0\u679A\u6728\u5C51\u3002"],
          ["\u64CD\u573A\u7684\u5E7F\u64AD\u5FF5\u9519\u4E86\u73ED\u7EA7\u540D\u79F0\uFF0C\u9886\u5956\u7684\u540C\u5B66\u4ECD\u4E3E\u7740\u5956\u72B6\u8DD1\u4E0A\u53F0\u3002"],
          ["\u8BFE\u95F4\u7FFB\u8FC7\u7684\u8BCD\u5178\u9875\u8FB9\u8D77\u4E86\u6BDB\uFF0C\u4E00\u679A\u5E72\u71E5\u7684\u94F6\u674F\u53F6\u5939\u5728\u5B57\u6BCDM\u9644\u8FD1\u3002"],
          ["\u5B66\u6821\u8D70\u5ECA\u7684\u73BB\u7483\u67DC\u91CC\u6446\u7740\u65E7\u6A21\u578B\uFF0C\u7EB8\u505A\u7684\u5C4B\u9876\u5DF2\u7ECF\u5FAE\u5FAE\u892A\u8272\u3002"],
          ["\u5730\u7406\u8BFE\u8BB2\u5230\u5B63\u98CE\uFF0C\u7A97\u5916\u7684\u6811\u6070\u597D\u88AB\u4E00\u9635\u98CE\u5439\u5F97\u671D\u540C\u4E00\u8FB9\u5F2F\u3002"],
          ["\u5348\u81EA\u4E60\u7684\u949F\u58F0\u54CD\u8FC7\uFF0C\u540E\u6392\u4F20\u6765\u8BA2\u4E66\u673A\u5408\u4E0A\u6700\u540E\u4E00\u4EFD\u8BB2\u4E49\u7684\u58F0\u97F3\u3002"],
          ["\u8BFE\u684C\u4E0A\u523B\u7740\u524D\u4E00\u5C4A\u5B66\u751F\u7559\u4E0B\u7684\u5C0F\u8239\uFF0C\u8239\u5E06\u65C1\u662F\u6A21\u7CCA\u7684\u65E5\u671F\u3002"],
          ["\u5316\u5B66\u5B9E\u9A8C\u7ED3\u675F\uFF0C\u6D17\u51C0\u7684\u70E7\u676F\u5012\u6263\u5728\u67B6\u4E0A\uFF0C\u676F\u58C1\u6162\u6162\u6ED1\u4E0B\u4E00\u6EF4\u6C34\u3002"],
          ["\u6821\u520A\u5370\u51FA\u6765\u65F6\uFF0C{name}\u53D1\u73B0\u81EA\u5DF1\u7684\u540D\u5B57\u6392\u5728\u63D2\u753B\u4E0B\u65B9\u7684\u6700\u672B\u4E00\u884C\u3002"],
          ["\u5BD2\u5047\u7ED3\u675F\u7684\u7B2C\u4E00\u5802\u8BFE\uFF0C\u51E0\u4E2A\u4EBA\u8F6E\u6D41\u8BB2\u8D77\u8DEF\u4E0A\u89C1\u5230\u7684\u96EA\u3002"],
          ["\u6392\u7EC3\u5385\u7684\u6728\u5730\u677F\u7559\u4E0B\u7C89\u7B14\u8BB0\u53F7\uFF0C\u6307\u5411\u6BCF\u4E2A\u4EBA\u8BE5\u7AD9\u7684\u4F4D\u7F6E\u3002"],
          ["\u501F\u9605\u5361\u4E0A\u76D6\u6EE1\u84DD\u8272\u65E5\u671F\u7AE0\uFF0C\u6700\u65E9\u7684\u4E00\u679A\u5DF2\u7ECF\u88AB\u624B\u6307\u78E8\u5F97\u53D1\u6DE1\u3002"],
          ["\u5BBF\u820D\u7A97\u5916\u7684\u68A7\u6850\u843D\u53F6\u5806\u5728\u8F66\u68DA\u9876\u4E0A\uFF0C\u65E9\u8BFE\u94C3\u54CD\u65F6\u88AB\u98CE\u5377\u8D70\u51E0\u7247\u3002"],
          ["\u8BFE\u5802\u6A21\u578B\u91CC\u7684\u7EB8\u6865\u627F\u4F4F\u4E86\u4E00\u76D2\u56DE\u5F62\u9488\uFF0C\u6865\u9762\u4E2D\u95F4\u5FAE\u5FAE\u5411\u4E0B\u5F2F\u3002"],
          ["\u671F\u672B\u5C55\u89C8\u64A4\u573A\u540E\uFF0C\u5899\u4E0A\u7559\u4E0B\u753B\u6846\u6321\u51FA\u7684\u6D45\u8272\u65B9\u5757\u3002"],
          ["\u6BD5\u4E1A\u8BBA\u6587\u7684\u53C2\u8003\u4E66\u645E\u5728\u5E8A\u8FB9\uFF0C\u6700\u4E0A\u9762\u4E00\u672C\u5939\u7740\u5199\u6EE1\u9875\u7801\u7684\u4FBF\u7B7E\u3002"],
          ["\u6668\u8BFB\u65F6\u6709\u4EBA\u628A\u5355\u8BCD\u5FF5\u6210\u4E86\u53E6\u4E00\u4E2A\u610F\u601D\uFF0C\u6574\u6392\u5EA7\u4F4D\u90FD\u5FCD\u4E0D\u4F4F\u7B11\u4E86\u3002"],
          ["\u96E8\u58F0\u76D6\u8FC7\u6559\u5BA4\u540E\u6392\u7684\u53D1\u8A00\uFF0C\u524D\u6392\u540C\u5B66\u628A\u7A97\u6237\u8F7B\u8F7B\u5408\u4E0A\u3002"],
          ["\u5B9E\u4E60\u7ED3\u675F\u90A3\u5929\uFF0C\u5DE5\u724C\u653E\u5728\u4FE1\u5C01\u91CC\u4EA4\u56DE\uFF0C\u6302\u7EF3\u8FD8\u7559\u7740\u6298\u75D5\u3002"],
          ["\u81EA\u4E60\u5BA4\u7684\u996E\u6C34\u673A\u4EAE\u8D77\u7EA2\u706F\uFF0C\u7A97\u8FB9\u7684\u5EA7\u4F4D\u5DF2\u7ECF\u7A7A\u51FA\u4E00\u5927\u534A\u3002"],
          ["\u6BD5\u4E1A\u5408\u5F71\u91CC\u6709\u4EBA\u772F\u8D77\u773C\u775B\uFF0C\u6444\u5F71\u5E08\u558A\u4E86\u4E24\u6B21\u624D\u7B49\u5230\u4E91\u906E\u4F4F\u592A\u9633\u3002"],
          ["\u5B9E\u5730\u6D4B\u7ED8\u56DE\u6765\u7684\u978B\u6CBE\u7740\u9EC4\u571F\uFF0C\u8BB0\u5F55\u672C\u7684\u7EB8\u89D2\u88AB\u5C71\u98CE\u5439\u5F97\u5377\u8D77\u6765\u3002"],
          ["\u7B54\u8FA9\u7ED3\u675F\u540E\uFF0C\u8D70\u5ECA\u91CC\u7684\u76C6\u683D\u88AB\u65E5\u5149\u7167\u4EAE\uFF0C{name}\u624D\u53D1\u73B0\u624B\u5FC3\u51FA\u4E86\u6C57\u3002"],
          ["\u5E7F\u64AD\u5BA4\u9001\u6765\u7684\u5931\u7269\u7BB1\u91CC\u6709\u4E00\u652F\u94A2\u7B14\uFF0C\u7B14\u5E3D\u4E0A\u523B\u7740\u4E0D\u8BA4\u8BC6\u7684\u59D3\u3002"],
          ["\u6821\u56ED\u91CC\u7684\u516C\u544A\u680F\u6362\u4E0A\u65B0\u6D77\u62A5\uFF0C\u4E0A\u4E00\u573A\u7535\u5F71\u7684\u80F6\u5E26\u75D5\u8FF9\u8FD8\u7559\u5728\u73BB\u7483\u4E0A\u3002"]
        ],
        career: [
          ["\u65E9\u73ED\u4EA4\u63A5\u7C3F\u4E0A\u6709\u4E00\u5904\u6C34\u6E0D\uFF0C\u591C\u73ED\u7559\u4E0B\u7684\u8BBE\u5907\u7F16\u53F7\u770B\u4E0D\u6E05\u4E86\u3002", "\u6253\u7535\u8BDD\u5411\u591C\u73ED\u540C\u4E8B\u6838\u5BF9\u7F16\u53F7", "\u5230\u73B0\u573A\u5BF9\u7167\u8BBE\u5907\u94ED\u724C"],
          ["\u5BA2\u6237\u9001\u6765\u7684\u6837\u54C1\u7F3A\u4E86\u4E00\u9897\u87BA\u9489\uFF0C\u9A8C\u6536\u65F6\u95F4\u5B9A\u5728\u4E0B\u5348\u3002", "\u62CD\u7167\u8BB0\u5F55\u7F3A\u4EF6\u5E76\u8054\u7CFB\u5BA2\u6237", "\u6E05\u70B9\u5E93\u5B58\u4E2D\u662F\u5426\u6709\u5339\u914D\u96F6\u4EF6"],
          ["\u4F1A\u8BAE\u5BA4\u7684\u767D\u677F\u5199\u6EE1\u4E86\u65B9\u6848\uFF0C\u89D2\u843D\u91CC\u8FD8\u6709\u4E0A\u4E00\u7EC4\u7559\u4E0B\u7684\u91C7\u8D2D\u6570\u5B57\u3002", "\u5148\u62CD\u4E0B\u767D\u677F\u518D\u64E6\u51FA\u7A7A\u4F4D", "\u628A\u8BA8\u8BBA\u79FB\u5230\u6709\u7A7A\u767D\u7EB8\u7684\u5927\u684C\u65C1"],
          ["\u65B0\u4EBA\u7B2C\u4E00\u6B21\u64CD\u4F5C\u6536\u94F6\u673A\uFF0C\u627E\u96F6\u65F6\u628A\u4E24\u5F20\u7EB8\u5E01\u7C98\u5728\u4E86\u4E00\u8D77\u3002", "\u966A\u65B0\u4EBA\u91CD\u65B0\u6838\u5BF9\u91D1\u989D", "\u8BF7\u987E\u5BA2\u7A0D\u7B49\u5E76\u6E05\u70B9\u94B1\u7BB1"],
          ["\u4ED3\u5E93\u6E05\u5355\u663E\u793A\u8FD8\u6709\u4E09\u7BB1\u8D27\uFF0C\u8D27\u67B6\u4E0A\u5374\u53EA\u5269\u4E24\u4E2A\u7A7A\u4F4D\u3002", "\u6838\u67E5\u6700\u8FD1\u7684\u51FA\u5E93\u8BB0\u5F55", "\u548C\u540C\u4E8B\u9010\u6392\u5BFB\u627E\u9519\u653E\u7684\u8D27\u7BB1"],
          ["\u5DE5\u5730\u7684\u56FE\u7EB8\u88AB\u98CE\u6380\u8D77\u4E00\u89D2\uFF0C\u627F\u5305\u5546\u6307\u7740\u5899\u9762\u8BE2\u95EE\u63D2\u5EA7\u9AD8\u5EA6\u3002", "\u62FF\u5377\u5C3A\u6838\u5BF9\u56FE\u7EB8\u6807\u9AD8", "\u8054\u7CFB\u8BBE\u8BA1\u4EBA\u5458\u786E\u8BA4\u73B0\u573A\u53D8\u66F4"],
          ["\u5348\u4F11\u65F6\u7535\u8BDD\u54CD\u8D77\uFF0C\u5408\u4F5C\u65B9\u8BF4\u5BC4\u51FA\u7684\u5408\u540C\u5C11\u76D6\u4E86\u4E00\u679A\u7AE0\u3002", "\u786E\u8BA4\u7F3A\u7AE0\u9875\u5E76\u5B89\u6392\u8865\u5BC4", "\u8BF7\u5BF9\u65B9\u5148\u53D1\u9001\u626B\u63CF\u4EF6\u6838\u5BF9"],
          ["\u82B1\u5E97\u6536\u5230\u4E00\u6279\u82B1\u830E\u6298\u635F\u7684\u767E\u5408\uFF0C\u5A5A\u793C\u5E03\u7F6E\u660E\u5929\u4E00\u65E9\u5F00\u59CB\u3002", "\u8054\u7CFB\u4F9B\u8D27\u5546\u8865\u9001\u82B1\u6750", "\u8C03\u6574\u82B1\u675F\u8BBE\u8BA1\u5E76\u544A\u77E5\u5BA2\u6237"],
          ["\u62A5\u544A\u91CC\u7684\u4E24\u5F20\u56FE\u4F7F\u7528\u4E86\u4E0D\u540C\u5355\u4F4D\uFF0C\u5BA1\u9605\u4F1A\u534A\u5C0F\u65F6\u540E\u5F00\u59CB\u3002", "\u7EDF\u4E00\u5355\u4F4D\u5E76\u91CD\u65B0\u6838\u7B97\u56FE\u8868", "\u5728\u4F1A\u4E0A\u8BF4\u660E\u5DEE\u5F02\u5E76\u4F1A\u540E\u4FEE\u8BA2"],
          ["\u96E8\u6C34\u4ECE\u5E97\u94FA\u95E8\u7F1D\u6E17\u8FDB\u6765\uFF0C\u7EB8\u7BB1\u91CC\u7684\u5546\u54C1\u79BB\u79EF\u6C34\u53EA\u6709\u4E00\u638C\u8FDC\u3002", "\u5148\u628A\u7EB8\u7BB1\u642C\u5230\u9AD8\u5904", "\u901A\u77E5\u7269\u4E1A\u68C0\u67E5\u95E8\u53E3\u6392\u6C34"],
          ["\u540C\u4E8B\u63D0\u51FA\u628A\u5468\u672B\u503C\u73ED\u6362\u5230\u5468\u4E8C\uFF0C{name}\u90A3\u5929\u5DF2\u7ECF\u7EA6\u4E86\u7259\u533B\u3002", "\u5546\u91CF\u6362\u5230\u53E6\u4E00\u4E2A\u7A7A\u6863", "\u5E2E\u540C\u4E8B\u8BE2\u95EE\u503C\u73ED\u8868\u4E0A\u7684\u5176\u4ED6\u4EBA"],
          ["\u9762\u8BD5\u5B98\u95EE\u8D77\u7B80\u5386\u4E0A\u7A7A\u51FA\u7684\u4E00\u5E74\uFF0C\u684C\u4E0A\u653E\u7740\u4E00\u676F\u5DF2\u7ECF\u51C9\u4E86\u7684\u8336\u3002", "\u89E3\u91CA\u90A3\u6BB5\u65F6\u95F4\u7167\u987E\u5BB6\u4EBA\u7684\u7ECF\u5386", "\u4ECB\u7ECD\u671F\u95F4\u5B8C\u6210\u7684\u57F9\u8BAD\u548C\u4F5C\u54C1"],
          ["\u70D8\u7119\u7089\u7684\u6E29\u5EA6\u6BD4\u8BBE\u5B9A\u503C\u504F\u9AD8\uFF0C\u7B2C\u4E00\u76D8\u9762\u5305\u8FB9\u7F18\u5DF2\u7ECF\u53D1\u6DF1\u3002", "\u6682\u505C\u70D8\u70E4\u5E76\u68C0\u67E5\u6E29\u5EA6\u8BA1", "\u8C03\u6574\u70E4\u76D8\u4F4D\u7F6E\u540E\u8BB0\u5F55\u53D8\u5316"],
          ["\u9879\u76EE\u9884\u7B97\u88AB\u7F29\u51CF\uFF0C\u5370\u5237\u5546\u62A5\u4EF7\u5355\u4E0A\u7684\u88C5\u8BA2\u8D39\u5360\u4E86\u4E0D\u5C0F\u4E00\u680F\u3002", "\u8BF7\u5370\u5237\u5546\u63D0\u4F9B\u4E0D\u540C\u88C5\u8BA2\u62A5\u4EF7", "\u548C\u56E2\u961F\u8BA8\u8BBA\u51CF\u5C11\u5370\u6570"],
          ["\u516C\u4EA4\u53F8\u673A\u53D1\u73B0\u540E\u89C6\u955C\u88AB\u96E8\u96FE\u906E\u4F4F\uFF0C\u8F66\u4E0A\u8FD8\u6709\u7B49\u7740\u51FA\u53D1\u7684\u4E58\u5BA2\u3002", "\u505C\u7A33\u8F66\u8F86\u64E6\u51C0\u955C\u9762", "\u901A\u77E5\u8C03\u5EA6\u5458\u68C0\u67E5\u9664\u96FE\u8BBE\u5907"],
          ["\u8BCA\u6240\u524D\u53F0\u63A5\u5230\u4E24\u4F4D\u540C\u540D\u60A3\u8005\u7684\u7535\u8BDD\uFF0C\u9884\u7EA6\u5355\u4E0A\u7684\u751F\u65E5\u53EA\u5199\u4E86\u4E00\u4F4D\u3002", "\u5206\u522B\u6838\u5BF9\u51FA\u751F\u65E5\u671F", "\u8BF7\u60A3\u8005\u5E26\u8BC1\u4EF6\u5230\u524D\u53F0\u786E\u8BA4"],
          ["\u7EF4\u4FEE\u5DE5\u62C6\u5F00\u65E7\u98CE\u6247\uFF0C\u53D1\u73B0\u7535\u7EBF\u5916\u76AE\u5DF2\u7ECF\u78E8\u7834\u3002", "\u5148\u65AD\u7535\u5E76\u66F4\u6362\u53D7\u635F\u7535\u7EBF", "\u5411\u4F4F\u6237\u89E3\u91CA\u6545\u969C\u548C\u7EF4\u4FEE\u8D39\u7528"],
          ["\u51FA\u7248\u793E\u5BC4\u6765\u7684\u6821\u6837\u628A\u4E00\u5F20\u7167\u7247\u7684\u8BF4\u660E\u653E\u9519\u4E86\u9875\u3002", "\u6807\u51FA\u9519\u4F4D\u5E76\u6838\u5BF9\u5168\u90E8\u56FE\u6CE8", "\u8054\u7CFB\u7F16\u8F91\u786E\u8BA4\u7167\u7247\u987A\u5E8F"],
          ["\u9910\u5385\u8BA2\u4F4D\u672C\u4E0A\u540C\u4E00\u5F20\u5706\u684C\u88AB\u8BB0\u4E86\u4E24\u7EC4\u5BA2\u4EBA\uFF0C\u65F6\u95F4\u53EA\u5DEE\u5341\u4E94\u5206\u949F\u3002", "\u8054\u7CFB\u5176\u4E2D\u4E00\u7EC4\u5546\u91CF\u6362\u684C", "\u68C0\u67E5\u5176\u4ED6\u684C\u4F4D\u5E76\u8C03\u6574\u5B89\u6392"],
          ["\u8FDC\u7A0B\u4F1A\u8BAE\u91CC\u5C4F\u5E55\u5171\u4EAB\u7A81\u7136\u505C\u4F4F\uFF0C\u6F14\u793A\u6587\u7A3F\u8FD8\u505C\u5728\u5C01\u9762\u3002", "\u628A\u6587\u4EF6\u53D1\u7ED9\u4E3B\u6301\u4EBA\u4EE3\u4E3A\u64AD\u653E", "\u6539\u7528\u7535\u8BDD\u8BB2\u89E3\u5173\u952E\u6570\u636E"],
          ["\u540C\u4E8B\u79BB\u804C\u524D\u7559\u4E0B\u4E00\u4E32\u6587\u4EF6\u5939\uFF0C\u547D\u540D\u53EA\u6709\u65E5\u671F\uFF0C\u6CA1\u6709\u9879\u76EE\u540D\u79F0\u3002", "\u6309\u5185\u5BB9\u6574\u7406\u76EE\u5F55\u5E76\u8BB0\u4E0B\u7528\u9014", "\u8BF7\u540C\u4E8B\u5728\u4EA4\u63A5\u4F1A\u4E0A\u8BF4\u660E\u7ED3\u6784"],
          ["\u7F1D\u7EAB\u673A\u9488\u811A\u7A81\u7136\u53D8\u5BC6\uFF0C\u5E03\u6599\u80CC\u9762\u5806\u8D77\u4E00\u56E2\u767D\u7EBF\u3002", "\u505C\u673A\u68C0\u67E5\u5E95\u7EBF\u662F\u5426\u7F20\u7ED5", "\u6362\u4E00\u5757\u5E9F\u5E03\u6D4B\u8BD5\u9488\u8DDD"],
          ["\u62DB\u8058\u5E7F\u544A\u5438\u5F15\u4E86\u8BB8\u591A\u5E94\u8058\u8005\uFF0C\u4F46\u5DE5\u4F5C\u5730\u70B9\u7684\u5730\u5740\u5199\u9519\u4E86\u697C\u53F7\u3002", "\u7ACB\u5373\u66F4\u6B63\u5E7F\u544A\u5E76\u901A\u77E5\u5DF2\u9884\u7EA6\u7684\u4EBA", "\u5728\u9519\u8BEF\u697C\u53F7\u95E8\u53E3\u5F20\u8D34\u6307\u5F15"],
          ["\u5929\u6C14\u9884\u62A5\u8BF4\u508D\u665A\u6709\u5927\u98CE\uFF0C\u6237\u5916\u5C55\u53F0\u7684\u6D77\u62A5\u67B6\u8FD8\u6CA1\u6709\u52A0\u91CD\u3002", "\u628A\u6C99\u888B\u56FA\u5B9A\u5230\u652F\u67B6\u5E95\u90E8", "\u8054\u7CFB\u4E3B\u529E\u65B9\u8C03\u6574\u5C55\u53F0\u4F4D\u7F6E"],
          ["\u5BA2\u6237\u8981\u6C42\u63D0\u524D\u4EA4\u4ED8\uFF0C\u56E2\u961F\u7684\u6D4B\u8BD5\u8BB0\u5F55\u8FD8\u7F3A\u6700\u540E\u4E00\u9875\u7B7E\u5B57\u3002", "\u89E3\u91CA\u5C1A\u9700\u5B8C\u6210\u7684\u68C0\u67E5\u5E76\u91CD\u5B9A\u65E5\u671F", "\u534F\u8C03\u6D4B\u8BD5\u4EBA\u5458\u4F18\u5148\u5B8C\u6210\u9A8C\u6536"],
          ["\u5496\u5561\u673A\u7684\u84B8\u6C7D\u7BA1\u5835\u4F4F\u4E86\uFF0C\u65E9\u9AD8\u5CF0\u961F\u4F0D\u5DF2\u6392\u5230\u95E8\u5916\u3002", "\u544A\u77E5\u987E\u5BA2\u6682\u65F6\u4F9B\u5E94\u5176\u4ED6\u996E\u54C1", "\u6309\u8BF4\u660E\u6E05\u6D01\u84B8\u6C7D\u7BA1"],
          ["\u540C\u90E8\u95E8\u7684\u7ECF\u9A8C\u5206\u4EAB\u5B89\u6392\u5728\u4E0B\u73ED\u540E\uFF0C\u51E0\u4F4D\u9700\u8981\u63A5\u5B69\u5B50\u7684\u540C\u4E8B\u65E0\u6CD5\u53C2\u52A0\u3002", "\u5EFA\u8BAE\u5F55\u5236\u6F14\u793A\u4F9B\u540C\u4E8B\u89C2\u770B", "\u63D0\u8BAE\u6539\u5230\u5348\u95F4\u4F1A\u8BAE\u65F6\u6BB5"],
          ["\u8FD0\u8F93\u8F66\u9001\u6765\u4E00\u6279\u74F7\u7816\uFF0C\u6700\u4E0A\u5C42\u7BB1\u89D2\u6709\u660E\u663E\u649E\u75D5\u3002", "\u5F53\u573A\u5F00\u7BB1\u68C0\u67E5\u5E76\u8BB0\u5F55", "\u8BF7\u53F8\u673A\u5728\u7B7E\u6536\u5355\u4E0A\u6CE8\u660E\u7834\u635F"],
          ["\u65B0\u8F6F\u4EF6\u81EA\u52A8\u5408\u5E76\u4E86\u4E24\u4E2A\u5BA2\u6237\u6863\u6848\uFF0C\u5730\u5740\u548C\u4ED8\u6B3E\u8BB0\u5F55\u6DF7\u5728\u4E00\u8D77\u3002", "\u6682\u505C\u4F7F\u7528\u5408\u5E76\u529F\u80FD\u5E76\u6062\u590D\u5907\u4EFD", "\u9010\u9879\u6838\u5BF9\u8BB0\u5F55\u540E\u8054\u7CFB\u6280\u672F\u652F\u6301"],
          ["\u88C1\u7F1D\u5E97\u7684\u8001\u987E\u5BA2\u5E26\u6765\u4E00\u4EF6\u65E7\u5916\u5957\uFF0C\u53EA\u60F3\u6362\u6389\u78E8\u635F\u7684\u8896\u53E3\u3002", "\u5BFB\u627E\u989C\u8272\u63A5\u8FD1\u7684\u5E03\u6599", "\u5148\u62C6\u4E0B\u4E00\u5C0F\u6BB5\u8896\u53E3\u786E\u8BA4\u7ED3\u6784"],
          ["\u4E00\u573A\u57F9\u8BAD\u5B89\u6392\u5728\u566A\u58F0\u5F88\u5927\u7684\u8F66\u95F4\uFF0C\u540E\u6392\u5458\u5DE5\u542C\u4E0D\u6E05\u5B89\u5168\u63D0\u793A\u3002", "\u5173\u505C\u9644\u8FD1\u8BBE\u5907\u540E\u518D\u8BB2\u89E3", "\u628A\u5173\u952E\u6B65\u9AA4\u5370\u6210\u5927\u5B57\u5361\u7247"],
          ["\u5E74\u5EA6\u8003\u6838\u8868\u8981\u6C42\u5217\u51FA\u6210\u679C\uFF0C{name}\u7FFB\u5230\u4E86\u6574\u5E74\u5904\u7406\u7684\u7EF4\u4FEE\u5DE5\u5355\u3002", "\u6309\u6545\u969C\u7C7B\u578B\u6574\u7406\u5B8C\u6210\u6570\u91CF", "\u6311\u51E0\u5F20\u5DE5\u5355\u8BF4\u660E\u590D\u6742\u95EE\u9898"],
          ["\u5E02\u573A\u644A\u4F4D\u7684\u7535\u5B50\u79E4\u7535\u91CF\u4E0D\u8DB3\uFF0C\u987E\u5BA2\u6B63\u7B49\u7740\u79F0\u4E00\u888B\u82F9\u679C\u3002", "\u6362\u4E0A\u5907\u7528\u7535\u6C60\u518D\u79F0\u91CD", "\u8BF7\u9694\u58C1\u644A\u4E3B\u6682\u501F\u7ECF\u8FC7\u68C0\u5B9A\u7684\u79E4"],
          ["\u6E05\u6D01\u73ED\u7ED3\u675F\u65F6\uFF0C\u8D70\u5ECA\u5730\u7816\u4E0A\u7684\u6C34\u6E0D\u7EC8\u4E8E\u88AB\u64E6\u53BB\uFF0C\u7A97\u5916\u5929\u8272\u521A\u4EAE\u3002"],
          ["\u516C\u4EA4\u7EC8\u70B9\u7AD9\u7684\u8C03\u5EA6\u5BA4\u91CC\uFF0C\u4E00\u53E0\u8F66\u6B21\u8868\u88AB\u9547\u7EB8\u538B\u4F4F\u4E86\u7FD8\u8D77\u7684\u89D2\u3002"],
          ["\u88C1\u597D\u7684\u5E03\u7247\u6309\u5C3A\u7801\u645E\u5728\u684C\u4E0A\uFF0C\u7C89\u7B14\u7EBF\u5728\u6DF1\u84DD\u5E03\u9762\u683C\u5916\u6E05\u6670\u3002"],
          ["\u90AE\u9012\u5458\u6574\u7406\u5B8C\u6700\u540E\u4E00\u888B\u4FE1\uFF0C\u624B\u80CC\u4E0A\u7559\u4E0B\u90AE\u6233\u5370\u6CE5\u7684\u6D45\u7EA2\u8272\u3002"],
          ["\u529E\u516C\u5BA4\u642C\u8D70\u65E7\u67DC\u5B50\u540E\uFF0C\u5899\u4E0A\u9732\u51FA\u4E00\u5C0F\u5757\u989C\u8272\u8F83\u6D45\u7684\u6F06\u9762\u3002"],
          ["\u4E0B\u73ED\u524D\u7684\u9762\u5305\u623F\u91CC\uFF0C\u94C1\u76D8\u51B7\u5374\u65F6\u53D1\u51FA\u8F7B\u5FAE\u7684\u54CD\u58F0\u3002"],
          ["\u4FEE\u8868\u5E08\u5085\u7528\u954A\u5B50\u5939\u8D77\u4E00\u679A\u6781\u5C0F\u7684\u9F7F\u8F6E\uFF0C\u5DE5\u4F5C\u706F\u7167\u4EAE\u4E86\u653E\u5927\u955C\u8FB9\u7F18\u3002"],
          ["\u4F1A\u8BAE\u7ED3\u675F\u540E\uFF0C\u73BB\u7483\u676F\u5E95\u7684\u6C34\u5708\u5728\u684C\u9762\u4E0A\u6392\u6210\u4E0D\u89C4\u5219\u7684\u4E00\u5217\u3002"],
          ["\u56FE\u4E66\u7BA1\u7406\u5458\u63A8\u7740\u8FD8\u4E66\u8F66\u7ECF\u8FC7\uFF0C\u6700\u4E0A\u9762\u4E00\u672C\u4E66\u7684\u4E66\u7B7E\u9732\u51FA\u534A\u622A\u3002"],
          ["\u4E00\u6574\u5929\u7684\u96C6\u5E02\u6563\u53BB\uFF0C\u644A\u4E3B\u628A\u96F6\u94B1\u76D2\u91CC\u7684\u786C\u5E01\u5012\u51FA\u6765\u9010\u679A\u6E05\u70B9\u3002"],
          ["\u8F66\u95F4\u65B0\u8D34\u7684\u5B89\u5168\u6807\u8BC6\u8FD8\u5F88\u5E73\u6574\uFF0C\u4E0B\u9762\u7684\u65E7\u9489\u5B54\u5374\u9732\u5728\u5899\u4E0A\u3002"],
          ["\u5916\u5356\u9A91\u624B\u5728\u5C4B\u6A90\u4E0B\u6574\u7406\u4FDD\u6E29\u7BB1\uFF0C\u96E8\u8863\u8896\u53E3\u6EF4\u4E0B\u51E0\u6EF4\u6C34\u3002"],
          ["\u6536\u5DE5\u65F6\uFF0C\u6728\u5320\u628A\u5228\u82B1\u626B\u6210\u4E00\u5806\uFF0C\u4E00\u622A\u6728\u7EB9\u6F02\u4EAE\u7684\u8FB9\u6599\u7559\u5728\u53F0\u9762\u3002"],
          ["\u65B0\u5F00\u7684\u4FBF\u5229\u5E97\u7B2C\u4E00\u6B21\u76D8\u70B9\uFF0C\u8D27\u67B6\u6807\u7B7E\u65C1\u8D34\u6EE1\u4E86\u4E34\u65F6\u5199\u7684\u4FBF\u7B7E\u3002"],
          ["\u7535\u8BDD\u63A5\u7EBF\u5458\u6458\u4E0B\u8033\u673A\uFF0C\u53D1\u73B0\u7A97\u5916\u7684\u8DEF\u706F\u5DF2\u7ECF\u4E00\u76CF\u76CF\u4EAE\u8D77\u3002"],
          ["\u8001\u5382\u623F\u6539\u9020\u540E\u7684\u7B2C\u4E00\u5929\uFF0C\u7535\u68AF\u65C1\u8FD8\u4FDD\u7559\u7740\u4E00\u5757\u78E8\u4EAE\u7684\u94DC\u5236\u697C\u5C42\u724C\u3002"],
          ["\u5370\u5237\u673A\u505C\u4E0B\u6765\u540E\uFF0C\u5E08\u5085\u62FF\u8D77\u7B2C\u4E00\u5F20\u6210\u54C1\u5BF9\u7740\u706F\u770B\u6CB9\u58A8\u662F\u5426\u5747\u5300\u3002"],
          ["\u529E\u516C\u5BA4\u690D\u7269\u957F\u51FA\u65B0\u53F6\uFF0C\u503C\u65E5\u8868\u4E0A\u7684\u6D47\u6C34\u65E5\u671F\u4E00\u76F4\u5199\u5230\u4E86\u6708\u5E95\u3002"],
          ["\u519C\u573A\u6E05\u6668\u88C5\u8F66\u65F6\uFF0C\u83DC\u7B50\u4E0A\u76D6\u7740\u6E7F\u5E03\uFF0C\u9632\u6B62\u53F6\u83DC\u88AB\u98CE\u5439\u852B\u3002"],
          ["\u57F9\u8BAD\u7ED3\u675F\u7684\u8BC1\u4E66\u5939\u5728\u6587\u4EF6\u888B\u91CC\uFF0C\u8FB9\u4E0A\u8FD8\u538B\u7740\u4E00\u652F\u501F\u6765\u7684\u5706\u73E0\u7B14\u3002"],
          ["\u5DE5\u4F5C\u53F0\u524D\u7684\u65E5\u5386\u7FFB\u5230\u65B0\u4E00\u6708\uFF0C\u4E0A\u4E00\u9875\u8BB0\u7740\u51E0\u6B21\u88AB\u63A8\u8FDF\u7684\u4F11\u606F\u65E5\u3002"],
          ["\u5267\u9662\u6563\u573A\u540E\uFF0C\u706F\u5149\u5E08\u4ECE\u68AF\u5B50\u4E0A\u53D6\u4E0B\u8D34\u7740\u7F16\u53F7\u7684\u6EE4\u8272\u7247\u3002"],
          ["\u6742\u8D27\u5E97\u6362\u4E86\u6536\u6B3E\u53F0\uFF0C\u65E7\u62BD\u5C49\u91CC\u53D1\u73B0\u4E00\u5F20\u591A\u5E74\u4EE5\u524D\u7684\u9001\u8D27\u5355\u3002"],
          ["\u5EFA\u7B51\u6A21\u578B\u9001\u5230\u5C55\u5385\u65F6\uFF0C\u900F\u660E\u7F69\u4E0A\u8FD8\u7559\u7740\u642C\u8FD0\u65F6\u8D34\u7684\u65B9\u5411\u7BAD\u5934\u3002"],
          ["\u591C\u73ED\u7ED3\u675F\uFF0C\u98DF\u5802\u521A\u84B8\u597D\u7684\u9992\u5934\u5728\u73BB\u7483\u7A97\u4E0A\u7559\u4E0B\u4E00\u5C42\u767D\u96FE\u3002"],
          ["\u4FEE\u597D\u7684\u81EA\u884C\u8F66\u4E00\u8F86\u8F86\u9760\u5728\u95E8\u8FB9\uFF0C\u8F66\u628A\u4E0A\u6302\u7740\u5199\u6709\u53D6\u8F66\u65E5\u671F\u7684\u7EB8\u724C\u3002"],
          ["\u9000\u4F11\u524D\u6574\u7406\u5DE5\u4F4D\uFF0C{name}\u4ECE\u7B14\u7B52\u5E95\u90E8\u6478\u51FA\u4E00\u679A\u65E9\u5DF2\u505C\u7528\u7684\u5DE5\u724C\u3002"]
        ],
        family: [
          ["\u996D\u684C\u4E0A\u6700\u540E\u4E00\u5757\u8C46\u8150\u7559\u5728\u76D8\u5B50\u4E2D\u592E\uFF0C\u5BB6\u4EBA\u4E92\u76F8\u7528\u7B77\u5B50\u793A\u610F\u3002", "\u628A\u8C46\u8150\u5206\u6210\u51E0\u5C0F\u5757", "\u5939\u7ED9\u4ECA\u5929\u505A\u996D\u7684\u4EBA"],
          ["\u5BB6\u91CC\u7684\u76F8\u518C\u8131\u4E86\u7EBF\uFF0C\u51E0\u5F20\u7167\u7247\u4ECE\u5C01\u5E95\u6ED1\u5230\u4E86\u5730\u6BEF\u4E0A\u3002", "\u6309\u80CC\u9762\u7684\u65E5\u671F\u6392\u597D\u7167\u7247", "\u627E\u9488\u7EBF\u628A\u76F8\u518C\u91CD\u65B0\u7F1D\u7262"],
          ["\u95E8\u53E3\u7684\u4F1E\u67B6\u6EE1\u4E86\uFF0C\u6E7F\u4F1E\u5C16\u628A\u5730\u57AB\u6D78\u51FA\u4E00\u5708\u6DF1\u8272\u3002", "\u628A\u4F1E\u6491\u5F00\u667E\u5728\u9633\u53F0", "\u62FF\u65E7\u6BDB\u5DFE\u64E6\u5E72\u95E8\u8FB9"],
          ["\u4EB2\u621A\u4ECE\u8FDC\u5904\u5BC4\u6765\u4E00\u7BB1\u68A8\uFF0C\u6700\u4E0A\u9762\u7684\u4E00\u53EA\u5728\u8DEF\u4E0A\u78D5\u7834\u4E86\u76AE\u3002", "\u628A\u78D5\u7834\u7684\u68A8\u5207\u5F00\u5F53\u5929\u5403", "\u5148\u6253\u7535\u8BDD\u544A\u8BC9\u4EB2\u621A\u68A8\u5DF2\u6536\u5230"],
          ["\u5BB6\u4EBA\u7EA6\u597D\u5468\u672B\u805A\u9910\uFF0C\u5374\u6709\u4EBA\u4E34\u65F6\u8981\u4E0A\u591C\u73ED\u3002", "\u628A\u805A\u9910\u63D0\u524D\u5230\u4E2D\u5348", "\u7559\u4E00\u4EFD\u996D\u7B49\u5BF9\u65B9\u4E0B\u73ED"],
          ["\u7A97\u5E18\u8F68\u9053\u5361\u4F4F\u4E86\uFF0C\u62C9\u7EF3\u60AC\u5728\u7A97\u8FB9\u591F\u4E0D\u5230\u7684\u4F4D\u7F6E\u3002", "\u642C\u7A33\u68AF\u5B50\u68C0\u67E5\u6ED1\u8F6E", "\u8054\u7CFB\u7EF4\u4FEE\u5E08\u5085\u6765\u5904\u7406"],
          ["\u5B69\u5B50\u7684\u6821\u670D\u53E3\u888B\u91CC\u6709\u4E00\u5F20\u76B1\u5DF4\u5DF4\u7684\u901A\u77E5\uFF0C\u660E\u5929\u9700\u8981\u5E26\u7EB8\u76D2\u3002", "\u548C\u5B69\u5B50\u4E00\u8D77\u627E\u5408\u9002\u7684\u7EB8\u76D2", "\u5728\u95E8\u8FB9\u8D34\u4E00\u5F20\u5E26\u7269\u63D0\u9192"],
          ["\u957F\u8F88\u7684\u624B\u673A\u5B57\u4F53\u592A\u5C0F\uFF0C\u67E5\u770B\u516C\u4EA4\u4FE1\u606F\u65F6\u603B\u8981\u772F\u8D77\u773C\u775B\u3002", "\u8C03\u5927\u5B57\u4F53\u5E76\u6F14\u793A\u5982\u4F55\u6062\u590D", "\u628A\u5E38\u7528\u7EBF\u8DEF\u5199\u5728\u7EB8\u5361\u4E0A"],
          ["\u642C\u5BB6\u6574\u7406\u9910\u5177\u65F6\uFF0C\u53D1\u73B0\u4E00\u53EA\u7F3A\u53E3\u7684\u84DD\u8FB9\u7897\u662F\u5BB6\u4EBA\u4E00\u76F4\u820D\u4E0D\u5F97\u6254\u7684\u3002", "\u7528\u5E03\u5305\u597D\u653E\u8FDB\u7EAA\u5FF5\u76D2", "\u548C\u5BB6\u4EBA\u5546\u91CF\u628A\u5B83\u6539\u4F5C\u82B1\u76C6"],
          ["\u4EB2\u4EBA\u6765\u8BBF\u65F6\u5E26\u4E86\u4E00\u76C6\u8309\u8389\uFF0C\u82B1\u82DE\u88AB\u8DEF\u4E0A\u7684\u98CE\u5439\u843D\u4E86\u51E0\u9897\u3002", "\u628A\u76C6\u683D\u653E\u5230\u907F\u98CE\u7684\u7A97\u8FB9", "\u7ED9\u6765\u8BBF\u7684\u4EBA\u5012\u8336\u6B47\u4E00\u4F1A\u513F"],
          ["\u665A\u996D\u716E\u591A\u4E86\u7C73\uFF0C\u51B0\u7BB1\u91CC\u7684\u4FDD\u9C9C\u76D2\u5374\u627E\u4E0D\u5230\u76D6\u5B50\u3002", "\u628A\u7C73\u996D\u5206\u88C5\u5230\u5E26\u76D6\u5BB9\u5668", "\u7528\u5269\u996D\u505A\u7B2C\u4E8C\u5929\u7684\u7092\u996D"],
          ["\u5144\u59B9\u4FE9\u60F3\u5728\u540C\u4E00\u5929\u501F\u7528\u5BB6\u91CC\u7684\u6298\u53E0\u684C\uFF0C\u4E00\u4E2A\u8981\u753B\u56FE\uFF0C\u4E00\u4E2A\u8981\u4FEE\u6A21\u578B\u3002", "\u5546\u91CF\u4E0A\u5348\u4E0B\u5348\u8F6E\u6D41\u4F7F\u7528", "\u628A\u53E6\u4E00\u5F20\u5C0F\u684C\u6E05\u51FA\u6765"],
          ["\u5BB6\u4EBA\u51C6\u5907\u51FA\u8FDC\u95E8\uFF0C\u884C\u674E\u7BB1\u62C9\u94FE\u5728\u8F6C\u89D2\u5904\u5361\u4F4F\u4E86\u4E00\u7247\u8863\u8896\u3002", "\u6162\u6162\u9000\u56DE\u62C9\u94FE\u53D6\u51FA\u8863\u8896", "\u91CD\u65B0\u6298\u53E0\u8863\u670D\u518D\u5408\u7BB1"],
          ["\u8001\u623F\u5B50\u7684\u95E8\u724C\u6389\u4E86\u4E00\u9897\u87BA\u4E1D\uFF0C\u5FEB\u9012\u5458\u603B\u5728\u5DF7\u53E3\u627E\u9519\u95E8\u3002", "\u91CF\u597D\u5B54\u8DDD\u53BB\u4E70\u87BA\u4E1D", "\u5148\u5728\u95E8\u65C1\u8D34\u6E05\u695A\u7684\u4E34\u65F6\u53F7\u7801"],
          ["\u6D17\u597D\u7684\u5E8A\u5355\u88AB\u4E00\u9635\u98CE\u5439\u843D\uFF0C\u8FB9\u89D2\u6CBE\u4E86\u9633\u53F0\u4E0A\u7684\u7070\u3002", "\u91CD\u65B0\u6D17\u51C0\u6CBE\u7070\u7684\u4E00\u89D2", "\u7528\u5939\u5B50\u56FA\u5B9A\u597D\u5176\u4F59\u5E8A\u5355"],
          ["\u4EB2\u4EBA\u5728\u7535\u8BDD\u91CC\u8BB2\u5230\u65E7\u90BB\u5C45\u642C\u8D70\uFF0C\u505C\u987F\u4E86\u597D\u4E00\u4F1A\u513F\u3002", "\u966A\u5BF9\u65B9\u56DE\u5FC6\u90A3\u6761\u65E7\u8857", "\u95EE\u95EE\u662F\u5426\u60F3\u7ED9\u90BB\u5C45\u5BC4\u5F20\u5361\u7247"],
          ["\u5B69\u5B50\u628A\u5BB6\u91CC\u7684\u9065\u63A7\u5668\u585E\u8FDB\u73A9\u5177\u7BB1\uFF0C\u7535\u89C6\u8282\u76EE\u5DF2\u7ECF\u5F00\u59CB\u3002", "\u548C\u5B69\u5B50\u4E00\u8D77\u4ECE\u73A9\u5177\u7BB1\u627E\u8D77", "\u7528\u7535\u89C6\u673A\u4E0A\u7684\u6309\u952E\u5148\u8C03\u53F0"],
          ["\u53A8\u623F\u6C34\u69FD\u4E0B\u7684\u7BA1\u9053\u6162\u6162\u6EF4\u6C34\uFF0C\u67DC\u5E95\u653E\u7740\u4E00\u888B\u9762\u7C89\u3002", "\u5148\u628A\u9762\u7C89\u79FB\u5F00\u5E76\u63A5\u4F4F\u6EF4\u6C34", "\u5173\u95ED\u6C34\u9600\u540E\u8054\u7CFB\u7EF4\u4FEE"],
          ["\u5BB6\u4EBA\u751F\u65E5\u90A3\u5929\uFF0C\u9884\u8BA2\u7684\u86CB\u7CD5\u88AB\u5199\u9519\u4E86\u540D\u5B57\u3002", "\u8BF7\u5E97\u5458\u66F4\u6B63\u7CD6\u724C", "\u5E26\u56DE\u86CB\u7CD5\u5E76\u81EA\u5DF1\u5199\u4E00\u5F20\u8D3A\u5361"],
          ["\u957F\u8F88\u7ED9{name}\u8BB2\u4E00\u9053\u5BB6\u5E38\u83DC\uFF0C\u8C03\u6599\u7684\u5206\u91CF\u5374\u603B\u8BF4\u201C\u653E\u4E00\u70B9\u201D\u3002", "\u8FB9\u505A\u8FB9\u79F0\u91CF\u5E76\u8BB0\u4E0B\u514B\u6570", "\u8BF7\u957F\u8F88\u793A\u8303\u4E00\u6B21\u706B\u5019"],
          ["\u5BB6\u5EAD\u7FA4\u91CC\u8F6C\u6765\u4E00\u6761\u5929\u6C14\u6D88\u606F\uFF0C\u51FA\u884C\u7684\u4EB2\u4EBA\u8FD8\u5728\u5C71\u8DEF\u4E0A\u3002", "\u67E5\u770B\u5F53\u5730\u9884\u8B66\u518D\u8F6C\u544A\u8DEF\u7EBF", "\u6253\u7535\u8BDD\u786E\u8BA4\u5BF9\u65B9\u662F\u5426\u5B89\u5168"],
          ["\u4E00\u5BB6\u4EBA\u53BB\u6CB3\u8FB9\u6563\u6B65\uFF0C\u8F6E\u6905\u5728\u788E\u77F3\u8DEF\u4E0A\u63A8\u5F97\u5F88\u5403\u529B\u3002", "\u5BFB\u627E\u9644\u8FD1\u5E73\u6574\u7684\u6B65\u9053", "\u966A\u5BB6\u4EBA\u5728\u957F\u6905\u65C1\u770B\u6CB3"],
          ["\u5B69\u5B50\u60F3\u628A\u6361\u6765\u7684\u8D1D\u58F3\u9001\u7ED9\u8FDC\u65B9\u7684\u8868\u4EB2\uFF0C\u7EB8\u76D2\u91CC\u6CA1\u6709\u7F13\u51B2\u7269\u3002", "\u7528\u65E7\u62A5\u7EB8\u5305\u597D\u8D1D\u58F3", "\u966A\u5B69\u5B50\u6311\u4E00\u4E2A\u7ED3\u5B9E\u7684\u76D2\u5B50"],
          ["\u5BB6\u91CC\u7684\u996D\u9505\u7A81\u7136\u574F\u4E86\uFF0C\u6CE1\u597D\u7684\u7C73\u5DF2\u7ECF\u653E\u5728\u6C34\u91CC\u3002", "\u501F\u90BB\u5C45\u7684\u9505\u716E\u996D", "\u7528\u7089\u7076\u4E0A\u7684\u6DF1\u9505\u8C03\u6574\u6C34\u91CF"],
          ["\u4EB2\u5C5E\u7559\u4E0B\u7684\u94A5\u5319\u6709\u597D\u51E0\u628A\uFF0C\u6807\u7B7E\u4E0A\u7684\u5B57\u8FF9\u5DF2\u88AB\u78E8\u6389\u3002", "\u9010\u628A\u8BD5\u9501\u5E76\u91CD\u65B0\u6807\u8BB0", "\u8BF7\u719F\u6089\u623F\u5B50\u7684\u5BB6\u4EBA\u4E00\u8D77\u8FA8\u8BA4"],
          ["\u805A\u4F1A\u7ED3\u675F\u540E\u53D1\u73B0\u6709\u4EBA\u5FD8\u4E86\u56F4\u5DFE\uFF0C\u6905\u80CC\u4E0A\u8FD8\u7559\u7740\u5BF9\u65B9\u7684\u5EA7\u4F4D\u5361\u3002", "\u6253\u7535\u8BDD\u7EA6\u5B9A\u5F52\u8FD8\u65F6\u95F4", "\u628A\u56F4\u5DFE\u6D17\u597D\u6536\u8FDB\u7EB8\u888B"],
          ["\u5BB6\u4EBA\u60F3\u5728\u9633\u53F0\u517B\u82B1\uFF0C\u53E6\u4E00\u4EBA\u62C5\u5FC3\u82B1\u76C6\u6321\u4F4F\u667E\u8863\u670D\u7684\u5730\u65B9\u3002", "\u91CF\u597D\u7A7A\u95F4\u540E\u6311\u7A84\u82B1\u67B6", "\u628A\u4E24\u76C6\u82B1\u653E\u5728\u7A97\u5185\u8BD5\u4E00\u5468"],
          ["\u770B\u671B\u4F4F\u9662\u4EB2\u4EBA\u65F6\uFF0C\u75C5\u623F\u89C4\u5B9A\u7684\u63A2\u89C6\u65F6\u95F4\u6BD4\u9884\u60F3\u77ED\u3002", "\u5148\u95EE\u5BF9\u65B9\u4ECA\u5929\u6700\u9700\u8981\u4EC0\u4E48", "\u628A\u5E26\u6765\u7684\u6362\u6D17\u8863\u7269\u4EA4\u7ED9\u966A\u62A4"],
          ["\u4E00\u5F20\u8001\u5730\u56FE\u4ECE\u7956\u7236\u7684\u4E66\u67DC\u91CC\u6389\u51FA\u6765\uFF0C\u8FB9\u4E0A\u7528\u94C5\u7B14\u5708\u7740\u4EE5\u524D\u4F4F\u8FC7\u7684\u8857\u3002", "\u8BF7\u7956\u7236\u8BB2\u8BB2\u5708\u51FA\u7684\u5730\u65B9", "\u628A\u5730\u56FE\u644A\u5E73\u88C5\u8FDB\u6587\u4EF6\u888B"],
          ["\u5BB6\u91CC\u5546\u91CF\u7ED9\u8001\u4EBA\u88C5\u6276\u624B\uFF0C\u6D74\u5BA4\u5899\u9762\u6709\u4E00\u5904\u7A7A\u9F13\u3002", "\u8BF7\u5E08\u5085\u68C0\u67E5\u9002\u5408\u56FA\u5B9A\u7684\u4F4D\u7F6E", "\u5148\u6E05\u7406\u6D74\u5BA4\u91CC\u7ECA\u811A\u7684\u6742\u7269"],
          ["\u8FC7\u8282\u5305\u7684\u7CBD\u5B50\u5927\u5C0F\u4E0D\u4E00\uFF0C\u68C9\u7EBF\u7ED5\u5F97\u6700\u7D27\u7684\u90A3\u53EA\u88AB\u653E\u5230\u4E86\u9505\u5E95\u3002", "\u8BB0\u4E0B\u4E0D\u540C\u7CBD\u5B50\u7684\u9985\u6599", "\u548C\u5BB6\u4EBA\u4E00\u8D77\u68C0\u67E5\u68C9\u7EBF\u662F\u5426\u7CFB\u7262"],
          ["\u5BB6\u4EBA\u5171\u7528\u7684\u8D26\u672C\u5C11\u8BB0\u4E86\u4E00\u7B14\u7535\u8D39\uFF0C\u6536\u636E\u538B\u5728\u8336\u51E0\u4E0B\u3002", "\u5BF9\u7167\u8D26\u5355\u8865\u4E0A\u65E5\u671F\u548C\u91D1\u989D", "\u548C\u5927\u5BB6\u5546\u91CF\u4EE5\u540E\u628A\u6536\u636E\u653E\u8FDB\u56FA\u5B9A\u62BD\u5C49"],
          ["\u4EB2\u621A\u6765\u501F\u6298\u53E0\u5E8A\uFF0C\u5E8A\u811A\u7684\u4E00\u679A\u5851\u6599\u57AB\u5DF2\u7ECF\u677E\u4E86\u3002", "\u5148\u56FA\u5B9A\u5E8A\u811A\u518D\u501F\u51FA\u53BB", "\u8BF4\u660E\u60C5\u51B5\u5E76\u5E2E\u5FD9\u5BFB\u627E\u5907\u7528\u57AB"],
          ["\u6E05\u6668\u6709\u4EBA\u5148\u8D77\u5E8A\u716E\u7CA5\uFF0C\u9505\u76D6\u8FB9\u7F18\u51DD\u51FA\u4E00\u5708\u7EC6\u5C0F\u7684\u6C34\u73E0\u3002"],
          ["\u8001\u7167\u7247\u91CC\u7684\u5B69\u5B50\u7A7F\u7740\u5BBD\u5927\u7684\u6BDB\u8863\uFF0C\u8896\u53E3\u88AB\u4ED4\u7EC6\u5730\u5377\u4E86\u4E24\u5C42\u3002"],
          ["\u5BB6\u4EBA\u4E00\u8D77\u62C6\u5FEB\u9012\uFF0C\u7EB8\u7BB1\u6700\u5E95\u4E0B\u85CF\u7740\u5546\u5BB6\u9001\u7684\u4E00\u5305\u82B1\u79CD\u3002"],
          ["\u996D\u540E\u6D17\u7897\u65F6\uFF0C\u6C34\u9F99\u5934\u7684\u6C34\u58F0\u76D6\u8FC7\u4E86\u5BA2\u5385\u91CC\u65AD\u65AD\u7EED\u7EED\u7684\u7B11\u58F0\u3002"],
          ["\u4EB2\u621A\u9001\u6765\u7684\u56F4\u5DFE\u6709\u4E00\u80A1\u6A1F\u6728\u7BB1\u7684\u5473\u9053\uFF0C\u6D41\u82CF\u88AB\u68B3\u5F97\u6574\u6574\u9F50\u9F50\u3002"],
          ["\u9633\u53F0\u667E\u7740\u4E00\u6392\u5927\u5C0F\u4E0D\u540C\u7684\u889C\u5B50\uFF0C\u6700\u5C0F\u7684\u4E00\u53CC\u88AB\u5939\u5728\u6B63\u4E2D\u95F4\u3002"],
          ["\u505C\u7535\u540E\uFF0C\u5BB6\u4EBA\u6478\u9ED1\u627E\u5230\u62BD\u5C49\u91CC\u7684\u624B\u7535\uFF0C\u5149\u7167\u4EAE\u4E86\u5899\u4E0A\u7684\u6302\u5386\u3002"],
          ["\u95E8\u94C3\u54CD\u8D77\u65F6\uFF0C\u90BB\u5C45\u9001\u56DE\u4E0A\u5468\u501F\u8D70\u7684\u76D8\u5B50\uFF0C\u76D8\u91CC\u591A\u4E86\u51E0\u5757\u81EA\u5236\u7CD5\u70B9\u3002"],
          ["\u5BB6\u4EBA\u628A\u65E7\u684C\u5E03\u7FFB\u4E86\u4E2A\u9762\u94FA\u4E0A\uFF0C\u892A\u8272\u7684\u82B1\u7EB9\u4ECD\u80FD\u4ECE\u80CC\u9762\u770B\u51FA\u6765\u3002"],
          ["\u5B69\u5B50\u5728\u7EB8\u4E0A\u753B\u4E86\u4E00\u8F86\u8F66\uFF0C\u6BCF\u6247\u7A97\u91CC\u90FD\u6324\u7740\u4E00\u4F4D\u5BB6\u4EBA\u7684\u8138\u3002"],
          ["\u5468\u672B\u5348\u540E\uFF0C\u957F\u8F88\u5750\u5728\u7A97\u8FB9\u5265\u8C46\u5B50\uFF0C\u8C46\u835A\u843D\u8FDB\u642A\u74F7\u76C6\u91CC\u3002"],
          ["\u5BB6\u91CC\u7684\u949F\u6162\u4E86\u4E94\u5206\u949F\uFF0C\u665A\u996D\u65F6\u6709\u4EBA\u6309\u6536\u97F3\u673A\u62A5\u65F6\u91CD\u65B0\u62E8\u597D\u3002"],
          ["\u8FDC\u65B9\u4EB2\u4EBA\u5BC4\u6765\u7684\u660E\u4FE1\u7247\u8D34\u5728\u51B0\u7BB1\u4E0A\uFF0C\u90AE\u6233\u538B\u4F4F\u4E86\u6D77\u8FB9\u7684\u4E00\u89D2\u3002"],
          ["\u9910\u684C\u8FB9\u591A\u653E\u4E86\u4E00\u628A\u6905\u5B50\uFF0C\u6905\u80CC\u4E0A\u642D\u7740\u521A\u6765\u63A2\u8BBF\u7684\u4EB2\u4EBA\u7684\u5916\u5957\u3002"],
          ["\u5BB6\u4EBA\u7FFB\u627E\u51AC\u8863\u65F6\uFF0C\u4E00\u53EA\u65E7\u624B\u5957\u4ECE\u6BDB\u8863\u8896\u5B50\u91CC\u6389\u4E86\u51FA\u6765\u3002"],
          ["\u5B69\u5B50\u7761\u7740\u540E\uFF0C\u5BA2\u5385\u79EF\u6728\u8FD8\u62FC\u6210\u4E00\u5EA7\u6865\uFF0C\u6A2A\u8DE8\u4E24\u672C\u539A\u4E66\u3002"],
          ["\u4EB2\u4EBA\u79BB\u5F00\u8F66\u7AD9\u524D\u56DE\u5934\u6325\u624B\uFF0C\u624B\u91CC\u7684\u5E03\u888B\u968F\u7740\u811A\u6B65\u8F7B\u8F7B\u6643\u52A8\u3002"],
          ["\u5BB6\u91CC\u6362\u4E86\u65B0\u7684\u706F\u6CE1\uFF0C\u539F\u672C\u660F\u6697\u7684\u7384\u5173\u7167\u51FA\u4E86\u978B\u67DC\u4E0A\u7684\u5212\u75D5\u3002"],
          ["\u6709\u4EBA\u5728\u65E5\u5386\u4E0A\u5708\u51FA\u5BB6\u4EBA\u7684\u751F\u65E5\uFF0C\u65C1\u8FB9\u7528\u5C0F\u5B57\u5199\u4E86\u559C\u6B22\u5403\u7684\u83DC\u3002"],
          ["\u53A8\u623F\u91CC\u7684\u65E7\u56F4\u88D9\u8865\u8FC7\u4E24\u6B21\uFF0C\u53E3\u888B\u91CC\u8FD8\u7559\u7740\u4E00\u5F20\u4E70\u83DC\u6E05\u5355\u3002"],
          ["\u4EB2\u4EBA\u89C6\u9891\u901A\u8BDD\u65F6\u628A\u955C\u5934\u8F6C\u5411\u7A97\u5916\uFF0C\u5C55\u793A\u9662\u5B50\u91CC\u521A\u5F00\u7684\u7B2C\u4E00\u6735\u82B1\u3002"],
          ["\u6362\u5B63\u6574\u7406\u836F\u7BB1\uFF0C\u5BB6\u4EBA\u628A\u8FC7\u671F\u836F\u5355\u72EC\u653E\u8FDB\u7EB8\u888B\uFF0C\u51C6\u5907\u9001\u5230\u56DE\u6536\u70B9\u3002"],
          ["\u4E45\u672A\u4F7F\u7528\u7684\u996D\u76D2\u88AB\u91CD\u65B0\u6D17\u51C0\uFF0C\u76D6\u5B50\u5185\u4FA7\u8FD8\u523B\u7740\u5C0F\u65F6\u5019\u7684\u540D\u5B57\u3002"],
          ["\u591C\u91CC\u8D77\u98CE\uFF0C\u5BB6\u4EBA\u8D77\u8EAB\u5173\u7A97\uFF0C\u987A\u624B\u628A\u6C99\u53D1\u4E0A\u7684\u8584\u6BEF\u53E0\u5230\u4E86\u6276\u624B\u4E0A\u3002"],
          ["\u56E2\u805A\u7684\u5408\u5F71\u6446\u5728\u4E66\u67B6\u4E0A\uFF0C\u4E00\u89D2\u88AB\u5348\u540E\u7684\u592A\u9633\u6652\u5F97\u7565\u5FAE\u53D1\u767D\u3002"],
          ["\u5BB6\u4EBA\u4ECE\u96C6\u5E02\u56DE\u6765\uFF0C\u63D0\u7BEE\u5E95\u90E8\u6EDA\u7740\u4E24\u9897\u6CA1\u6709\u88C5\u8FDB\u888B\u5B50\u7684\u5C0F\u571F\u8C46\u3002"],
          ["\u6574\u7406\u62BD\u5C49\u65F6\uFF0C\u4E00\u5F20\u65E7\u8F66\u7968\u4ECE\u5BB6\u4EBA\u7684\u4FE1\u5C01\u91CC\u6ED1\u51FA\u6765\uFF0C\u65E5\u671F\u5DF2\u7ECF\u892A\u8272\u3002"]
        ],
        love: [
          ["\u7EA6\u4F1A\u7684\u9762\u9986\u53EA\u5269\u9760\u95E8\u7684\u4F4D\u7F6E\uFF0C\u98CE\u628A\u684C\u4E0A\u7684\u7EB8\u5DFE\u5439\u8FDB\u4E86\u6C64\u7897\u3002", "\u6362\u5230\u91CC\u9762\u7A7A\u51FA\u7684\u684C\u5B50", "\u8BF7\u5E97\u5458\u518D\u62FF\u51E0\u5F20\u7EB8\u5DFE"],
          ["\u4E24\u4EBA\u7B49\u672B\u73ED\u8F66\u65F6\uFF0C\u5BF9\u65B9\u628A\u624B\u4F38\u8FDB\u5927\u8863\u53E3\u888B\uFF0C\u6478\u51FA\u4E00\u9897\u538B\u6241\u7684\u8584\u8377\u7CD6\u3002", "\u63B0\u5F00\u7CD6\u548C\u5BF9\u65B9\u5206\u7740\u5403", "\u7B11\u7740\u6536\u4E0B\uFF0C\u7B49\u56DE\u5BB6\u518D\u5C1D"],
          ["\u7B2C\u4E00\u6B21\u53BB\u5BF9\u65B9\u5BB6\u5403\u996D\uFF0C\u732B\u5728\u978B\u67DC\u4E0A\u76EF\u7740\u4F60\u5E26\u6765\u7684\u82B1\u675F\u3002", "\u95EE\u82B1\u74F6\u53EF\u4EE5\u653E\u5728\u54EA\u91CC", "\u5148\u8BA9\u732B\u95FB\u95FB\u81EA\u5DF1\u7684\u624B"],
          ["\u7535\u5F71\u9662\u6563\u573A\uFF0C\u4F34\u4FA3\u53D1\u73B0\u7968\u6839\u80CC\u9762\u5370\u7740\u4E00\u5F20\u9644\u8FD1\u4E66\u5E97\u7684\u6298\u4EF7\u5238\u3002", "\u4E00\u8D77\u53BB\u4E66\u5E97\u770B\u770B", "\u628A\u7968\u6839\u5939\u8FDB\u968F\u8EAB\u7684\u4E66\u91CC"],
          ["\u5BF9\u65B9\u51C6\u5907\u7684\u751F\u65E5\u665A\u9910\u6709\u4E9B\u54B8\uFF0C\u9505\u91CC\u8FD8\u5269\u4E00\u52FA\u756A\u8304\u9171\u3002", "\u52A0\u4E9B\u756A\u8304\u9171\u91CD\u65B0\u8C03\u5473", "\u5012\u4E24\u676F\u6C34\u966A\u7740\u6162\u6162\u5403"],
          ["\u96E8\u5929\u5171\u6491\u4E00\u628A\u4F1E\uFF0C\u4F34\u4FA3\u80A9\u4E0A\u7684\u5E03\u5305\u9732\u51FA\u4E00\u89D2\u6B63\u5728\u5438\u6C34\u3002", "\u628A\u5E03\u5305\u6362\u5230\u4F1E\u4E0B", "\u5C06\u81EA\u5DF1\u7684\u5916\u5957\u76D6\u5728\u5305\u4E0A"],
          ["\u4E24\u4EBA\u8BA8\u8BBA\u662F\u5426\u642C\u5230\u4E00\u8D77\u4F4F\uFF0C\u684C\u4E0A\u644A\u7740\u5404\u81EA\u7684\u901A\u52E4\u7EBF\u8DEF\u56FE\u3002", "\u7B97\u7B97\u6BCF\u5929\u7684\u5F80\u8FD4\u65F6\u95F4", "\u5148\u5546\u91CF\u5404\u81EA\u9700\u8981\u7684\u72EC\u5904\u7A7A\u95F4"],
          ["\u4F34\u4FA3\u5FD9\u5B8C\u591C\u73ED\u56DE\u5BB6\uFF0C\u95E8\u53E3\u653E\u7740\u4F60\u7559\u7684\u4E00\u53CC\u5E72\u51C0\u62D6\u978B\u3002", "\u70ED\u4E00\u7897\u7CA5\u7B49\u5BF9\u65B9\u6D17\u6F31", "\u628A\u7A97\u5E18\u62C9\u597D\u8BA9\u5BF9\u65B9\u4F11\u606F"],
          ["\u4E89\u6267\u8FC7\u540E\uFF0C\u5BF9\u65B9\u628A\u6CA1\u559D\u5B8C\u7684\u8336\u63A8\u5230\u684C\u8FB9\uFF0C\u676F\u6CBF\u6709\u4E00\u5708\u6DE1\u6DE1\u7684\u6C34\u5370\u3002", "\u7B49\u53CC\u65B9\u5E73\u9759\u540E\u518D\u8C08", "\u5148\u628A\u81EA\u5DF1\u7684\u611F\u53D7\u5199\u4E0B\u6765"],
          ["\u65C5\u884C\u8BA2\u623F\u65F6\uFF0C\u4F34\u4FA3\u5E0C\u671B\u9760\u8FD1\u8F66\u7AD9\uFF0C\u4F60\u66F4\u5728\u610F\u591C\u91CC\u5B89\u9759\u3002", "\u67E5\u770B\u623F\u95F4\u9694\u97F3\u7684\u8BC4\u4EF7", "\u4E00\u8D77\u627E\u79BB\u8F66\u7AD9\u7A0D\u8FDC\u7684\u4F4F\u5904"],
          ["\u5BF9\u65B9\u5B66\u7740\u7EC7\u56F4\u5DFE\uFF0C\u7B2C\u4E00\u6392\u9488\u811A\u677E\u7D27\u4E0D\u4E00\uFF0C\u7EBF\u5934\u8FD8\u6302\u5728\u8FB9\u4E0A\u3002", "\u6234\u4E0A\u56F4\u5DFE\u62CD\u5F20\u7167\u7247", "\u8BF7\u5BF9\u65B9\u6559\u4F60\u8D77\u7B2C\u4E00\u9488"],
          ["\u76F8\u8BC6\u591A\u5E74\u7684\u4E24\u4E2A\u4EBA\u5750\u5728\u8BCA\u5BA4\u5916\uFF0C\u4F34\u4FA3\u53CD\u590D\u6298\u7740\u6302\u53F7\u5355\u7684\u4E00\u89D2\u3002", "\u966A\u5BF9\u65B9\u6574\u7406\u60F3\u95EE\u533B\u751F\u7684\u95EE\u9898", "\u63E1\u4F4F\u5BF9\u65B9\u7684\u624B\u5B89\u9759\u7B49\u5019"],
          ["\u4F60\u8BB0\u9519\u4E86\u7EAA\u5FF5\u65E5\uFF0C\u4F34\u4FA3\u4E70\u56DE\u7684\u5C0F\u86CB\u7CD5\u5728\u51B0\u7BB1\u91CC\u653E\u4E86\u4E00\u591C\u3002", "\u8BA4\u771F\u9053\u6B49\u5E76\u542C\u5BF9\u65B9\u8BF4\u5B8C", "\u5199\u4E0B\u65E5\u671F\u540E\u7EA6\u65F6\u95F4\u4E00\u8D77\u8865\u8FC7"],
          ["\u516C\u56ED\u91CC\u7684\u957F\u6905\u521A\u5237\u8FC7\u6F06\uFF0C\u5BF9\u65B9\u62C9\u4F4F\u4F60\uFF0C\u6307\u4E86\u6307\u6276\u624B\u4E0A\u7684\u544A\u793A\u3002", "\u6CBF\u5C0F\u8DEF\u518D\u627E\u4E00\u5904\u5EA7\u4F4D", "\u7AD9\u5728\u6811\u836B\u4E0B\u5206\u4EAB\u5E26\u6765\u7684\u6A58\u5B50"],
          ["\u4F34\u4FA3\u60F3\u8F9E\u6389\u5DE5\u4F5C\u5B66\u4E60\u70D8\u7119\uFF0C\u8BD5\u505A\u7684\u9762\u5305\u5E95\u90E8\u70E4\u5F97\u6709\u4E9B\u786C\u3002", "\u4E00\u8D77\u6838\u7B97\u5B66\u4E60\u671F\u95F4\u7684\u5F00\u9500", "\u966A\u5BF9\u65B9\u4E86\u89E3\u9644\u8FD1\u7684\u8BFE\u7A0B"],
          ["\u4E24\u4EBA\u53BB\u770B\u623F\uFF0C\u7A97\u53F0\u4E0A\u6709\u524D\u4F4F\u6237\u7559\u4E0B\u7684\u4E00\u4E2A\u7A7A\u9E1F\u5DE2\u3002", "\u95EE\u623F\u4E1C\u7A97\u6237\u662F\u5426\u6F0F\u96E8", "\u7AD9\u5230\u7A97\u8FB9\u770B\u770B\u767D\u5929\u7684\u5149\u7EBF"],
          ["\u5BF9\u65B9\u5728\u7535\u8BDD\u91CC\u63D0\u8D77\u4E00\u4EF6\u96BE\u8FC7\u7684\u4E8B\uFF0C\u8EAB\u540E\u7684\u6C34\u58F6\u4E00\u76F4\u54CD\u7740\u3002", "\u63D0\u9192\u5BF9\u65B9\u5148\u5173\u706B\u518D\u6162\u6162\u8BF4", "\u95EE\u5BF9\u65B9\u73B0\u5728\u5E0C\u671B\u600E\u6837\u966A\u4F34"],
          ["\u4F34\u4FA3\u5E26\u4F60\u8BA4\u8BC6\u670B\u53CB\uFF0C\u9910\u684C\u4E0A\u6709\u4EBA\u63D0\u8D77\u4F60\u4E0D\u613F\u516C\u5F00\u7684\u5F80\u4E8B\u3002", "\u8BF7\u5BF9\u65B9\u6362\u4E2A\u8BDD\u9898", "\u996D\u540E\u544A\u8BC9\u4F34\u4FA3\u81EA\u5DF1\u7684\u754C\u9650"],
          ["\u4E24\u4EBA\u5728\u65E7\u8D27\u5E02\u573A\u6311\u676F\u5B50\uFF0C\u4E00\u53EA\u676F\u67C4\u4E0A\u6709\u7EC6\u5C0F\u7684\u4FEE\u8865\u75D5\u8FF9\u3002", "\u95EE\u644A\u4E3B\u676F\u5B50\u80FD\u5426\u88C5\u70ED\u6C34", "\u6311\u4E00\u53EA\u5B8C\u597D\u7684\u676F\u5B50\u9001\u7ED9\u5BF9\u65B9"],
          ["\u4F34\u4FA3\u9A91\u8F66\u6454\u7834\u4E86\u88E4\u819D\uFF0C\u56DE\u5BB6\u65F6\u8FD8\u63D0\u7740\u6CA1\u6709\u6454\u574F\u7684\u8C46\u8150\u3002", "\u5148\u966A\u5BF9\u65B9\u6E05\u6D17\u64E6\u4F24", "\u628A\u8C46\u8150\u653E\u8FDB\u51B0\u7BB1\u518D\u627E\u836F\u7BB1"],
          ["\u8FDC\u8DDD\u79BB\u604B\u4EBA\u7EA6\u597D\u89C6\u9891\u5403\u996D\uFF0C\u5C4F\u5E55\u90A3\u5934\u7684\u9762\u6761\u5DF2\u7ECF\u5768\u6210\u4E00\u56E2\u3002", "\u5404\u81EA\u8BB2\u8BB2\u4ECA\u5929\u9047\u89C1\u7684\u4EBA", "\u6539\u7EA6\u4E00\u4E2A\u7F51\u7EDC\u7A33\u5B9A\u7684\u65F6\u95F4"],
          ["\u4F34\u4FA3\u7684\u7236\u4EB2\u4F4F\u9662\uFF0C\u4E24\u4EBA\u5546\u91CF\u8F6E\u6D41\u63A2\u671B\uFF0C\u65E5\u5386\u4E0A\u5DF2\u6709\u51E0\u4E2A\u5DE5\u4F5C\u9884\u7EA6\u3002", "\u5148\u786E\u8BA4\u75C5\u623F\u7684\u63A2\u89C6\u5B89\u6392", "\u548C\u4F34\u4FA3\u8BA8\u8BBA\u5404\u81EA\u80FD\u627F\u62C5\u7684\u65F6\u95F4"],
          ["\u4F60\u4EEC\u5728\u6CB3\u8FB9\u6563\u6B65\uFF0C\u5BF9\u65B9\u505C\u4E0B\u6765\u7CFB\u677E\u5F00\u7684\u978B\u5E26\uFF0C\u8DEF\u706F\u521A\u521A\u4EAE\u8D77\u3002", "\u7B49\u5BF9\u65B9\u7CFB\u597D\u518D\u8D70", "\u501F\u8DEF\u706F\u5E2E\u5FD9\u7167\u4EAE\u811A\u8FB9"],
          ["\u4F34\u4FA3\u4FDD\u5B58\u7740\u4F60\u5199\u9519\u5B57\u7684\u4FBF\u6761\uFF0C\u7EB8\u89D2\u88AB\u78C1\u94C1\u538B\u5728\u51B0\u7BB1\u4E0A\u3002", "\u5728\u65C1\u8FB9\u6DFB\u4E00\u5F20\u65B0\u7684\u4FBF\u6761", "\u95EE\u5BF9\u65B9\u4E3A\u4EC0\u4E48\u7559\u4E0B\u5B83"],
          ["\u4E24\u4EBA\u8BA1\u5212\u517B\u72D7\uFF0C\u623F\u4E1C\u5408\u540C\u91CC\u5173\u4E8E\u5BA0\u7269\u7684\u4E00\u884C\u5B57\u5370\u5F97\u5F88\u5C0F\u3002", "\u5148\u5411\u623F\u4E1C\u786E\u8BA4\u89C4\u5B9A", "\u8BA8\u8BBA\u905B\u72D7\u548C\u7167\u987E\u7684\u5206\u5DE5"],
          ["\u5BF9\u65B9\u5FD8\u8BB0\u5E26\u773C\u955C\uFF0C\u5728\u9910\u5385\u628A\u83DC\u5355\u4E3E\u5F97\u5F88\u8FDC\u3002", "\u8F7B\u58F0\u5FF5\u51FA\u4ECA\u5929\u7684\u83DC\u54C1", "\u8BF7\u670D\u52A1\u5458\u5E2E\u5FD9\u627E\u5927\u5B57\u83DC\u5355"],
          ["\u4F34\u4FA3\u60F3\u628A\u5468\u672B\u7559\u7ED9\u8001\u670B\u53CB\uFF0C\u4F60\u539F\u672C\u8BA2\u597D\u4E86\u4E24\u4EBA\u7684\u5F92\u6B65\u8DEF\u7EBF\u3002", "\u6539\u7EA6\u53E6\u4E00\u4E2A\u51FA\u53D1\u65E5\u671F", "\u8BF4\u51FA\u81EA\u5DF1\u7684\u5931\u843D\u5E76\u5546\u91CF\u5B89\u6392"],
          ["\u591A\u5E74\u540E\u91CD\u9022\uFF0C\u66FE\u7ECF\u559C\u6B22\u7684\u4EBA\u9012\u6765\u4E00\u5F20\u8FD1\u7167\uFF0C\u80CC\u9762\u5199\u7740\u5B69\u5B50\u7684\u540D\u5B57\u3002", "\u95EE\u8D77\u7167\u7247\u62CD\u6444\u7684\u5730\u65B9", "\u5206\u4EAB\u8FD9\u4E9B\u5E74\u5404\u81EA\u7684\u8FD1\u51B5"],
          ["\u7B2C\u4E00\u6B21\u7275\u624B\u65F6\uFF0C\u638C\u5FC3\u90FD\u6CBE\u4E86\u521A\u5265\u5F00\u7684\u6A58\u5B50\u6C41\u3002"],
          ["\u4F34\u4FA3\u5728\u4F60\u52A0\u73ED\u7684\u665A\u4E0A\u7559\u4E86\u4E00\u76CF\u5C0F\u706F\uFF0C\u676F\u57AB\u4E0B\u538B\u7740\u70ED\u6C64\u7684\u505A\u6CD5\u3002"],
          ["\u4E24\u4EBA\u5728\u5E02\u573A\u4E70\u82B1\uFF0C\u5356\u82B1\u4EBA\u628A\u6700\u540E\u4E00\u679D\u6D0B\u6854\u6897\u6DFB\u8FDB\u4E86\u7EB8\u5305\u3002"],
          ["\u5BF9\u65B9\u6253\u547C\u565C\u7684\u95F4\u9699\uFF0C\u7A97\u5916\u4F20\u6765\u6E05\u6668\u7B2C\u4E00\u8F86\u6E05\u6D01\u8F66\u7684\u94C3\u58F0\u3002"],
          ["\u4E00\u573A\u5C0F\u96EA\u843D\u5728\u56F4\u5DFE\u4E0A\uFF0C\u4F34\u4FA3\u4F4E\u5934\u66FF\u4F60\u62C2\u53BB\u9886\u53E3\u7684\u96EA\u7C92\u3002"],
          ["\u76F8\u4EB2\u7ED3\u675F\u65F6\uFF0C\u5BF9\u65B9\u8BA4\u771F\u8BB0\u4E0B\u4E86\u4F60\u63A8\u8350\u7684\u90A3\u5BB6\u4FEE\u978B\u94FA\u3002"],
          ["\u4F34\u4FA3\u628A\u6D17\u597D\u7684\u8349\u8393\u6446\u6210\u4E00\u5708\uFF0C\u4E2D\u95F4\u7559\u7ED9\u4F60\u4E00\u9897\u5F62\u72B6\u6B6A\u659C\u7684\u3002"],
          ["\u4F60\u4EEC\u5E76\u6392\u770B\u65E7\u7535\u5F71\uFF0C\u6295\u5F71\u4EEA\u7684\u5149\u843D\u5728\u5BF9\u65B9\u5FAE\u5FAE\u53D1\u767D\u7684\u9B13\u89D2\u3002"],
          ["\u4E00\u5C01\u6CA1\u5BC4\u51FA\u7684\u60C5\u4E66\u5939\u5728\u8BCD\u5178\u91CC\uFF0C\u4FE1\u5C01\u4E0A\u7684\u80F6\u6C34\u65E9\u5DF2\u5931\u53BB\u9ECF\u6027\u3002"],
          ["\u4F34\u4FA3\u51FA\u5DEE\u56DE\u6765\uFF0C\u884C\u674E\u7BB1\u91CC\u5E26\u7740\u4E00\u5757\u7528\u9910\u5DFE\u7EB8\u5305\u597D\u7684\u5F53\u5730\u7CD5\u70B9\u3002"],
          ["\u4E24\u4EBA\u7B2C\u4E00\u6B21\u89C1\u9762\u7684\u5496\u5561\u9986\u6362\u4E86\u62DB\u724C\uFF0C\u95E8\u53E3\u90A3\u68F5\u6811\u5374\u957F\u9AD8\u4E86\u3002"],
          ["\u5BF9\u65B9\u5728\u83DC\u5E02\u573A\u8BA4\u9519\u4E86\u4F60\uFF0C\u62CD\u5230\u964C\u751F\u4EBA\u7684\u80A9\u8180\u540E\u7EA2\u7740\u8138\u9053\u6B49\u3002"],
          ["\u4F34\u4FA3\u7761\u7740\u65F6\u4ECD\u63E1\u7740\u4E66\uFF0C\u4E66\u9875\u505C\u5728\u5939\u7740\u8F66\u7968\u7684\u90A3\u4E00\u7AE0\u3002"],
          ["\u4F60\u4EEC\u5728\u8F66\u7AD9\u544A\u522B\uFF0C\u5E7F\u64AD\u5FF5\u5230\u4E0B\u4E00\u73ED\u8F66\u65F6\u8C01\u90FD\u6CA1\u6709\u7ACB\u523B\u677E\u624B\u3002"],
          ["\u4F34\u4FA3\u5728\u53A8\u623F\u54FC\u6B4C\uFF0C\u5FD8\u4E86\u8BCD\u4FBF\u7528\u6C34\u9F99\u5934\u7684\u8282\u594F\u63A5\u4E0B\u53BB\u3002"],
          ["\u4E24\u4EBA\u7684\u96E8\u978B\u667E\u5728\u95E8\u5916\uFF0C\u978B\u7B52\u91CC\u5404\u63D2\u7740\u4E00\u56E2\u65E7\u62A5\u7EB8\u3002"],
          ["\u5BF9\u65B9\u6536\u5230\u5F55\u53D6\u901A\u77E5\u7684\u90A3\u5929\uFF0C\u628A\u4FE1\u7EB8\u4E3E\u5230\u7A97\u8FB9\u770B\u4E86\u53C8\u770B\u3002"],
          ["\u4F60\u4EEC\u5728\u5A5A\u793C\u540E\u7684\u6E05\u6668\u6536\u62FE\u684C\u5B50\uFF0C\u4ECE\u82B1\u74F6\u91CC\u6361\u51FA\u4E00\u679A\u9057\u843D\u7684\u53D1\u5939\u3002"],
          ["\u4F34\u4FA3\u628A\u6700\u540E\u4E00\u7247\u70E4\u7EA2\u85AF\u63A8\u8FC7\u6765\uFF0C\u624B\u6307\u4E0A\u8FD8\u6CBE\u7740\u4E00\u70B9\u9ED1\u7070\u3002"],
          ["\u8282\u65E5\u7684\u4EBA\u7FA4\u6563\u53BB\u540E\uFF0C\u4E24\u4E2A\u4EBA\u6162\u6162\u8D70\u8FC7\u6EE1\u5730\u5F69\u7EB8\u7684\u5E7F\u573A\u3002"],
          ["\u591A\u5E74\u4E00\u8D77\u751F\u6D3B\uFF0C\u4F34\u4FA3\u4ECD\u8BB0\u5F97\u4F60\u559D\u8336\u65F6\u4E60\u60EF\u5148\u628A\u676F\u76D6\u6380\u5F00\u4E00\u6761\u7F1D\u3002"],
          ["\u4F60\u4EEC\u5728\u9633\u53F0\u542C\u96E8\uFF0C\u667E\u8863\u7EF3\u4E0A\u7684\u6728\u5939\u5076\u5C14\u78B0\u51FA\u8F7B\u8F7B\u7684\u54CD\u58F0\u3002"]
        ],
        health: [
          ["\u4F53\u68C0\u524D\u7684\u6E05\u6668\uFF0C{name}\u628A\u7A7A\u8179\u63D0\u793A\u5355\u6298\u597D\uFF0C\u585E\u8FDB\u5916\u5957\u53E3\u888B\u3002", "\u5E26\u4E0A\u8FC7\u53BB\u7684\u68C0\u67E5\u8BB0\u5F55", "\u786E\u8BA4\u91C7\u8840\u540E\u53EF\u4EE5\u5403\u7684\u65E9\u9910"],
          ["\u6362\u5B63\u65F6\u9F3B\u5B50\u6709\u4E9B\u4E0D\u8212\u670D\uFF0C\u7A97\u53F0\u79EF\u4E86\u4E00\u5C42\u7EC6\u7070\u3002", "\u64E6\u51C0\u7A97\u53F0\u5E76\u89C2\u5BDF\u53D8\u5316", "\u5411\u533B\u751F\u8BF4\u660E\u6301\u7EED\u7684\u75C7\u72B6"],
          ["\u5B66\u6821\u64CD\u573A\u8DD1\u6B65\u540E\u978B\u8DDF\u78E8\u7EA2\u4E86\u4E00\u5C0F\u5757\uFF0C\u889C\u5B50\u5377\u5230\u4E86\u811A\u5E95\u3002", "\u6E05\u6D17\u78E8\u7EA2\u7684\u5730\u65B9\u5E76\u6362\u597D\u889C\u5B50", "\u544A\u8BC9\u8001\u5E08\u5E76\u6682\u65F6\u4F11\u606F"],
          ["\u7259\u5237\u7684\u5237\u6BDB\u5411\u5916\u6563\u5F00\uFF0C\u7259\u818F\u76D6\u4E0A\u7ED3\u4E86\u4E00\u5708\u767D\u8272\u7684\u5E72\u6CAB\u3002", "\u6362\u4E00\u652F\u8F6F\u6BDB\u7259\u5237", "\u628A\u5237\u7259\u7528\u54C1\u6D17\u51C0\u667E\u5E72"],
          ["\u5348\u7761\u9192\u6765\u8116\u5B50\u6709\u4E9B\u50F5\uFF0C\u6795\u5934\u6ED1\u5230\u4E86\u5E8A\u6CBF\u3002", "\u7F13\u6162\u6D3B\u52A8\u5E76\u8C03\u6574\u6795\u5934\u4F4D\u7F6E", "\u82E5\u4E0D\u9002\u6301\u7EED\u5C31\u54A8\u8BE2\u533B\u751F"],
          ["\u5BB6\u91CC\u7684\u4F53\u6E29\u8BA1\u7535\u6C60\u6CA1\u7535\uFF0C\u836F\u7BB1\u91CC\u53EA\u5269\u4E00\u8282\u578B\u53F7\u4E0D\u540C\u7684\u7535\u6C60\u3002", "\u53BB\u836F\u5E97\u4E70\u5BF9\u5E94\u578B\u53F7", "\u501F\u7528\u53EF\u9760\u7684\u4F53\u6E29\u8BA1\u6D4B\u91CF"],
          ["\u6E38\u6CF3\u8BFE\u7ED3\u675F\u540E\u8033\u6735\u8FDB\u4E86\u6C34\uFF0C\u6BDB\u5DFE\u8FD8\u6302\u5728\u66F4\u8863\u5BA4\u7684\u94A9\u5B50\u4E0A\u3002", "\u64E6\u5E72\u5916\u8033\u5E76\u544A\u8BC9\u6559\u7EC3", "\u4FA7\u5934\u7B49\u5F85\u6C34\u81EA\u7136\u6D41\u51FA"],
          ["\u770B\u5C4F\u5E55\u4E45\u4E86\u773C\u775B\u53D1\u5E72\uFF0C\u7A97\u5916\u7684\u6811\u5F71\u5DF2\u4ECE\u684C\u89D2\u79FB\u5230\u4E86\u5899\u4E0A\u3002", "\u79BB\u5F00\u5C4F\u5E55\u4F11\u606F\u4E00\u4F1A\u513F", "\u8C03\u6574\u5C4F\u5E55\u4F4D\u7F6E\u548C\u5BA4\u5185\u5149\u7EBF"],
          ["\u533B\u751F\u5EFA\u8BAE\u8BB0\u5F55\u5934\u75DB\u53D1\u751F\u7684\u65F6\u95F4\uFF0C\u684C\u4E0A\u6B63\u597D\u6709\u4E00\u672C\u7A7A\u767D\u5C0F\u518C\u5B50\u3002", "\u8BB0\u4E0B\u75C7\u72B6\u548C\u5F53\u5929\u7684\u60C5\u51B5", "\u5728\u624B\u673A\u91CC\u8BBE\u4E00\u4E2A\u8BB0\u5F55\u63D0\u9192"],
          ["\u996D\u540E\u836F\u7247\u8FD8\u5728\u5206\u88C5\u76D2\u91CC\uFF0C\u76D2\u76D6\u4E0A\u6807\u7740\u661F\u671F\u4E8C\u3002", "\u6838\u5BF9\u533B\u5631\u540E\u6309\u65F6\u670D\u836F", "\u5411\u836F\u5E08\u786E\u8BA4\u6F0F\u670D\u8BE5\u5982\u4F55\u5904\u7406"],
          ["\u697C\u68AF\u53E3\u7684\u706F\u574F\u4E86\uFF0C\u591C\u91CC\u53BB\u6D17\u624B\u95F4\u8981\u7ECF\u8FC7\u90A3\u6BB5\u6697\u5904\u3002", "\u8054\u7CFB\u7269\u4E1A\u66F4\u6362\u706F\u6CE1", "\u6682\u65F6\u653E\u4E00\u76CF\u7A33\u5B9A\u7684\u5C0F\u591C\u706F"],
          ["\u590D\u8BCA\u65F6\u533B\u751F\u63D0\u5230\u4E24\u4E2A\u6CBB\u7597\u65B9\u6848\uFF0C\u7EB8\u4E0A\u753B\u7740\u4E0D\u540C\u7684\u65F6\u95F4\u5B89\u6392\u3002", "\u8BF7\u533B\u751F\u89E3\u91CA\u5404\u81EA\u7684\u5229\u5F0A", "\u5E26\u56DE\u8D44\u6599\u540E\u6574\u7406\u95EE\u9898\u518D\u54A8\u8BE2"],
          ["\u5B69\u5B50\u6234\u7740\u65B0\u773C\u955C\u8BFB\u7ED8\u672C\uFF0C\u603B\u5FCD\u4E0D\u4F4F\u4ECE\u955C\u6846\u4E0A\u65B9\u5077\u770B\u3002", "\u95EE\u5B69\u5B50\u54EA\u91CC\u89C9\u5F97\u4E0D\u8212\u670D", "\u966A\u5B69\u5B50\u56DE\u9A8C\u5149\u5904\u68C0\u67E5\u8C03\u6574"],
          ["\u5348\u996D\u5403\u5F97\u592A\u5FEB\uFF0C\u80C3\u91CC\u6709\u4E9B\u4E0D\u9002\uFF0C\u4FDD\u6E29\u676F\u91CC\u7684\u6C34\u8FD8\u662F\u6E29\u7684\u3002", "\u653E\u6162\u8282\u594F\u5750\u4E00\u4F1A\u513F", "\u7559\u610F\u75C7\u72B6\u5E76\u5728\u6301\u7EED\u65F6\u5C31\u533B"],
          ["\u6E05\u6668\u6563\u6B65\u9047\u5230\u8DEF\u9762\u7ED3\u51B0\uFF0C\u5E38\u8D70\u7684\u5C0F\u5761\u4E0A\u95EA\u7740\u8584\u8584\u4E00\u5C42\u4EAE\u3002", "\u6539\u8D70\u6E05\u626B\u8FC7\u7684\u5E73\u8DEF", "\u7B49\u51B0\u878D\u5316\u540E\u518D\u51FA\u95E8"],
          ["\u7761\u524D\u624B\u673A\u4EAE\u4E2A\u4E0D\u505C\uFF0C\u5E8A\u5934\u7684\u95F9\u949F\u5DF2\u7ECF\u6307\u5411\u5F88\u665A\u3002", "\u628A\u901A\u77E5\u8C03\u6210\u9759\u97F3", "\u5C06\u624B\u673A\u653E\u5230\u591F\u4E0D\u7740\u7684\u684C\u4E0A"],
          ["\u836F\u5E97\u53D6\u836F\u65F6\uFF0C\u65B0\u836F\u76D2\u7684\u989C\u8272\u548C\u4E0A\u6B21\u4E0D\u540C\uFF0C\u540D\u5B57\u5370\u5728\u4FA7\u9762\u3002", "\u8BF7\u836F\u5E08\u6838\u5BF9\u836F\u540D\u548C\u7528\u6CD5", "\u62FF\u51FA\u65E7\u836F\u76D2\u5BF9\u7167\u5904\u65B9"],
          ["\u5B69\u5B50\u7684\u819D\u76D6\u64E6\u7834\u4E86\u76AE\uFF0C\u88E4\u817F\u4E0A\u7C98\u7740\u4E00\u7C92\u5C0F\u77F3\u5B50\u3002", "\u7528\u6E05\u6C34\u51B2\u6D17\u5E76\u68C0\u67E5\u4F24\u53E3", "\u8BF7\u5BB6\u4EBA\u5E2E\u5FD9\u53D6\u6765\u5E72\u51C0\u7EB1\u5E03"],
          ["\u542C\u529B\u68C0\u67E5\u524D\uFF0C\u8001\u4EBA\u62C5\u5FC3\u542C\u9519\u6307\u4EE4\uFF0C\u624B\u91CC\u6525\u7740\u9884\u7EA6\u5355\u3002", "\u8BF7\u68C0\u67E5\u4EBA\u5458\u653E\u6162\u8BB2\u89E3", "\u966A\u8001\u4EBA\u63D0\u524D\u8BF4\u51FA\u81EA\u5DF1\u7684\u62C5\u5FC3"],
          ["\u51B0\u7BB1\u91CC\u6709\u6628\u665A\u5269\u7684\u6C64\uFF0C\u9505\u76D6\u5185\u4FA7\u51DD\u7740\u4E00\u5C42\u6C34\u73E0\u3002", "\u786E\u8BA4\u4FDD\u5B58\u65F6\u95F4\u540E\u5145\u5206\u52A0\u70ED", "\u5982\u679C\u4FDD\u5B58\u60C5\u51B5\u4E0D\u660E\u5C31\u53E6\u505A\u996D"],
          ["\u5065\u8EAB\u540E\u5C0F\u817F\u9178\u80C0\uFF0C\u8FD0\u52A8\u8BB0\u5F55\u663E\u793A\u4ECA\u5929\u8D70\u4E86\u6BD4\u5E73\u65F6\u8FDC\u5F97\u591A\u7684\u8DEF\u3002", "\u5B89\u6392\u4F11\u606F\u5E76\u8865\u5145\u6C34\u5206", "\u4E0B\u6B21\u9010\u6E10\u589E\u52A0\u8FD0\u52A8\u91CF"],
          ["\u996D\u684C\u4E0A\u6709\u4EBA\u5BF9\u575A\u679C\u8FC7\u654F\uFF0C\u70B9\u5FC3\u76D8\u65C1\u6CA1\u6709\u6807\u6CE8\u914D\u6599\u3002", "\u67E5\u770B\u5305\u88C5\u4E0A\u7684\u914D\u6599\u8868", "\u4E3A\u5BF9\u65B9\u51C6\u5907\u786E\u8BA4\u5B89\u5168\u7684\u98DF\u7269"],
          ["\u957F\u671F\u670D\u7528\u7684\u836F\u5FEB\u7528\u5B8C\u4E86\uFF0C\u590D\u8BCA\u9884\u7EA6\u8FD8\u5728\u4E0B\u5468\u3002", "\u8054\u7CFB\u8BCA\u6240\u8BE2\u95EE\u7EED\u836F\u5B89\u6392", "\u6E05\u70B9\u5269\u4F59\u836F\u91CF\u5E76\u8BB0\u4E0B\u7528\u836F\u60C5\u51B5"],
          ["\u6234\u52A9\u542C\u5668\u7684\u4EB2\u4EBA\u5728\u5608\u6742\u9910\u9986\u91CC\u542C\u4E0D\u6E05\u5BF9\u8BDD\u3002", "\u6362\u5230\u5B89\u9759\u7684\u89D2\u843D\u4EA4\u8C08", "\u9762\u5BF9\u9762\u653E\u6162\u8BED\u901F\u8BF4\u8BDD"],
          ["\u5929\u6C14\u9884\u62A5\u63D0\u793A\u9AD8\u6E29\uFF0C\u7A97\u5916\u7684\u67CF\u6CB9\u8DEF\u521A\u8FC7\u5348\u5C31\u6CDB\u8D77\u70ED\u6C14\u3002", "\u628A\u6563\u6B65\u6539\u5728\u51C9\u723D\u65F6\u6BB5", "\u51C6\u5907\u996E\u6C34\u5E76\u7559\u610F\u8EAB\u4F53\u611F\u53D7"],
          ["\u65B0\u4E70\u7684\u8FD0\u52A8\u978B\u8BD5\u7A7F\u65F6\u811A\u8DBE\u6709\u70B9\u6324\uFF0C\u978B\u76D2\u91CC\u8FD8\u653E\u7740\u5C0F\u7968\u3002", "\u6362\u4E00\u53CC\u5408\u811A\u7684\u978B", "\u4E0B\u5348\u811A\u90E8\u7A0D\u80C0\u65F6\u518D\u8BD5\u5C3A\u7801"],
          ["\u590D\u67E5\u62A5\u544A\u4E0A\u7684\u6570\u5B57\u8BA9\u4EBA\u62C5\u5FC3\uFF0C\u65C1\u8FB9\u7684\u53C2\u8003\u8303\u56F4\u5370\u5F97\u5F88\u5BC6\u3002", "\u9884\u7EA6\u533B\u751F\u89E3\u91CA\u7ED3\u679C", "\u5E26\u4E0A\u65E7\u62A5\u544A\u6BD4\u8F83\u53D8\u5316"],
          ["\u5C0F\u670B\u53CB\u4E0D\u613F\u6253\u9884\u9632\u9488\uFF0C\u5019\u8BCA\u6905\u4E0A\u653E\u7740\u6700\u559C\u6B22\u7684\u5E03\u5154\u5B50\u3002", "\u5982\u5B9E\u544A\u8BC9\u5B69\u5B50\u63A5\u4E0B\u6765\u4F1A\u53D1\u751F\u4EC0\u4E48", "\u8BA9\u5B69\u5B50\u62B1\u7740\u5E03\u5154\u5B50\u7B49\u5F85"],
          ["\u6D74\u5BA4\u5730\u7816\u6D17\u540E\u6709\u4E9B\u6ED1\uFF0C\u6276\u624B\u65C1\u7684\u9632\u6ED1\u57AB\u5377\u8D77\u4E86\u8FB9\u3002", "\u94FA\u5E73\u6216\u66F4\u6362\u9632\u6ED1\u57AB", "\u628A\u5E38\u7528\u7269\u54C1\u653E\u5230\u5BB9\u6613\u62FF\u7684\u4F4D\u7F6E"],
          ["\u8FDE\u7EED\u51E0\u5929\u5FC3\u60C5\u4F4E\u843D\uFF0C\u684C\u4E0A\u7684\u65E5\u5386\u88AB\u6495\u5230\u4E86\u5468\u56DB\u5C31\u505C\u4F4F\u4E86\u3002", "\u8054\u7CFB\u4FE1\u4EFB\u7684\u4EBA\u804A\u4E00\u804A", "\u9884\u7EA6\u4E13\u4E1A\u4EBA\u5458\u8C08\u8C08\u8FD1\u51B5"],
          ["\u591C\u91CC\u9192\u6765\u559D\u6C34\uFF0C\u5E8A\u5934\u676F\u91CC\u7684\u6C34\u6620\u7740\u8D70\u5ECA\u7684\u4E00\u7EBF\u706F\u5149\u3002"],
          ["\u8BCA\u6240\u7684\u5019\u8BCA\u5C4F\u5E55\u8DF3\u5230\u4E0B\u4E00\u4E2A\u53F7\u7801\uFF0C\u65C1\u8FB9\u6709\u4EBA\u8F7B\u8F7B\u5408\u4E0A\u6742\u5FD7\u3002"],
          ["\u65B0\u914D\u7684\u773C\u955C\u64E6\u51C0\u540E\uFF0C\u8FDC\u5904\u516C\u4EA4\u7AD9\u724C\u4E0A\u7684\u5B57\u6E05\u695A\u4E86\u8BB8\u591A\u3002"],
          ["\u6563\u6B65\u56DE\u6765\uFF0C\u978B\u5E95\u5939\u4E86\u4E00\u7247\u94F6\u674F\u53F6\uFF0C\u53F6\u8109\u4E0A\u8FD8\u5E26\u7740\u9732\u6C34\u3002"],
          ["\u62A4\u58EB\u5728\u521B\u53EF\u8D34\u4E0A\u753B\u4E86\u4E00\u4E2A\u5C0F\u592A\u9633\uFF0C\u5B69\u5B50\u7EC8\u4E8E\u677E\u5F00\u6525\u7D27\u7684\u624B\u3002"],
          ["\u5348\u996D\u540E\u5C0F\u61A9\u7247\u523B\uFF0C\u7A97\u5E18\u7F1D\u91CC\u7684\u5149\u505C\u5728\u53E0\u597D\u7684\u6BDB\u6BEF\u4E0A\u3002"],
          ["\u5EB7\u590D\u7EC3\u4E60\u7ED3\u675F\uFF0C\u676F\u4E2D\u7684\u6E29\u6C34\u5DF2\u51C9\uFF0C\u8BB0\u4E8B\u672C\u4E0A\u591A\u4E86\u4E00\u4E2A\u5C0F\u52FE\u3002"],
          ["\u96E8\u540E\u7A7A\u6C14\u6E05\u51C9\uFF0C{name}\u6CBF\u7740\u5E73\u5766\u7684\u6CB3\u5824\u8D70\u5230\u7B2C\u4E8C\u68F5\u67F3\u6811\u3002"],
          ["\u542C\u5B8C\u533B\u751F\u7684\u89E3\u91CA\uFF0C\u5BB6\u5C5E\u628A\u95EE\u9898\u5355\u4E0A\u6700\u540E\u4E00\u884C\u8F7B\u8F7B\u5212\u6389\u3002"],
          ["\u6652\u8FC7\u7684\u88AB\u5B50\u6709\u9633\u5149\u7684\u6C14\u5473\uFF0C\u6795\u5957\u8FB9\u7F18\u88AB\u629A\u5F97\u5E73\u5E73\u6574\u6574\u3002"],
          ["\u65E9\u996D\u684C\u4E0A\u6446\u7740\u5207\u5F00\u7684\u68A8\u548C\u4E00\u7897\u71D5\u9EA6\uFF0C\u52FA\u67C4\u642D\u5728\u7897\u6CBF\u3002"],
          ["\u5B69\u5B50\u7B2C\u4E00\u6B21\u81EA\u5DF1\u7CFB\u597D\u8FD0\u52A8\u978B\uFF0C\u8E72\u5728\u95E8\u8FB9\u68C0\u67E5\u4E86\u4E24\u904D\u978B\u5E26\u3002"],
          ["\u5019\u8BCA\u5BA4\u7684\u9C7C\u7F38\u91CC\uFF0C\u4E00\u6761\u5C0F\u9C7C\u7A7F\u8FC7\u6C34\u8349\u4E0B\u65B9\u7684\u9676\u7F50\u3002"],
          ["\u8001\u4EBA\u7EC3\u4E60\u7AD9\u8D77\u65F6\uFF0C\u6905\u5B50\u7A33\u7A33\u9760\u7740\u5899\uFF0C\u7A97\u5916\u6709\u4EBA\u5728\u626B\u843D\u53F6\u3002"],
          ["\u590D\u8BCA\u7ED3\u675F\u540E\uFF0C\u836F\u5E08\u5728\u7528\u836F\u8BF4\u660E\u4E0A\u5708\u51FA\u4E86\u9700\u8981\u6CE8\u610F\u7684\u65F6\u95F4\u3002"],
          ["\u6E05\u6668\u7684\u53A8\u623F\u91CC\uFF0C\u6C34\u58F6\u70E7\u5F00\u4E86\uFF0C\u676F\u5B50\u65C1\u653E\u7740\u5F53\u5929\u7684\u836F\u76D2\u3002"],
          ["\u4E00\u591C\u597D\u7720\u540E\u9192\u6765\uFF0C\u7A97\u53F0\u4E0A\u7684\u8584\u8377\u53F6\u6B63\u5411\u7740\u5149\u8212\u5C55\u5F00\u3002"],
          ["\u6E38\u6CF3\u9986\u7684\u50A8\u7269\u67DC\u95E8\u5408\u4E0A\uFF0C\u6E7F\u6BDB\u5DFE\u88AB\u88C5\u8FDB\u4E86\u9632\u6C34\u888B\u3002"],
          ["\u8F6E\u6905\u7684\u8F6E\u80CE\u5145\u8DB3\u6C14\u540E\uFF0C\u5728\u5E73\u6574\u7684\u9662\u8DEF\u4E0A\u8F6C\u5F97\u8F7B\u5FEB\u4E86\u4E9B\u3002"],
          ["\u5B69\u5B50\u91CF\u8EAB\u9AD8\u65F6\u8E2E\u8D77\u811A\u5C16\uFF0C\u88AB\u5BB6\u4EBA\u7B11\u7740\u63D0\u9192\u628A\u811A\u8DDF\u653E\u5E73\u3002"],
          ["\u508D\u665A\u7684\u4F38\u5C55\u8BFE\u7ED3\u675F\uFF0C\u5927\u5BB6\u628A\u57AB\u5B50\u5377\u597D\u653E\u56DE\u67B6\u5B50\u3002"],
          ["\u6D17\u624B\u6C60\u65C1\u8D34\u7740\u5B69\u5B50\u753B\u7684\u80A5\u7682\u6CE1\uFF0C\u7EB8\u5F20\u7684\u4E00\u89D2\u88AB\u6C34\u6C7D\u5377\u8D77\u3002"],
          ["\u65E7\u75C5\u5386\u7528\u6A61\u76AE\u7B4B\u6346\u6210\u4E00\u645E\uFF0C\u6700\u65B0\u7684\u68C0\u67E5\u5355\u5E73\u653E\u5728\u6700\u4E0A\u9762\u3002"],
          ["\u96E8\u58F0\u6E10\u5C0F\u65F6\uFF0C\u75C5\u623F\u91CC\u4F20\u6765\u9694\u58C1\u5E8A\u5BB6\u5C5E\u524A\u82F9\u679C\u7684\u7EC6\u54CD\u3002"],
          ["\u51AC\u65E5\u7684\u592A\u9633\u7167\u8FDB\u5BA2\u5385\uFF0C{name}\u628A\u6905\u5B50\u632A\u5230\u6696\u548C\u7684\u5730\u65B9\u5750\u4E0B\u3002"]
        ],
        society: [
          ["\u56FE\u4E66\u9986\u8FD8\u4E66\u7BB1\u585E\u6EE1\u4E86\uFF0C\u4E00\u672C\u753B\u518C\u7684\u5C01\u9762\u9732\u5728\u6295\u9012\u53E3\u5916\u3002", "\u544A\u8BC9\u5DE5\u4F5C\u4EBA\u5458\u7BB1\u5B50\u5DF2\u6EE1", "\u7B49\u5DE5\u4F5C\u4EBA\u5458\u53D6\u51FA\u4E66\u540E\u518D\u5F52\u8FD8"],
          ["\u516C\u4EA4\u8F66\u4E0A\u6709\u4EBA\u63A8\u7740\u5A74\u513F\u8F66\uFF0C\u8FC7\u9053\u88AB\u4E00\u53EA\u5927\u884C\u674E\u7BB1\u6321\u4F4F\u3002", "\u5E2E\u5FD9\u8BE2\u95EE\u80FD\u5426\u632A\u52A8\u884C\u674E", "\u8BA9\u51FA\u9760\u8FD1\u8F66\u95E8\u7684\u7A7A\u95F4"],
          ["\u793E\u533A\u516C\u544A\u680F\u4E0A\u7684\u505C\u6C34\u901A\u77E5\u88AB\u96E8\u6253\u6E7F\uFF0C\u65F6\u95F4\u4E00\u680F\u6A21\u7CCA\u4E86\u3002", "\u5411\u7269\u4E1A\u6838\u5B9E\u505C\u6C34\u65F6\u95F4", "\u628A\u786E\u8BA4\u7684\u4FE1\u606F\u8F6C\u544A\u9694\u58C1\u4F4F\u6237"],
          ["\u6295\u7968\u7AD9\u95E8\u53E3\u6392\u7740\u961F\uFF0C\u4E00\u4F4D\u8001\u4EBA\u770B\u4E0D\u6E05\u5730\u4E0A\u7684\u65B9\u5411\u7BAD\u5934\u3002", "\u6307\u7ED9\u8001\u4EBA\u770B\u65E0\u969C\u788D\u5165\u53E3", "\u8BF7\u5DE5\u4F5C\u4EBA\u5458\u63D0\u4F9B\u6307\u5F15"],
          ["\u8857\u89D2\u6591\u9A6C\u7EBF\u65C1\u7684\u6309\u94AE\u677E\u52A8\u4E86\uFF0C\u7B49\u706F\u7684\u4EBA\u53CD\u590D\u6309\u4E5F\u6CA1\u6709\u53CD\u5E94\u3002", "\u8BB0\u4E0B\u8DEF\u53E3\u4F4D\u7F6E\u5411\u7BA1\u7406\u90E8\u95E8\u53CD\u6620", "\u63D0\u9192\u540C\u884C\u7684\u4EBA\u7559\u610F\u4FE1\u53F7\u706F"],
          ["\u697C\u4E0B\u56DE\u6536\u7BB1\u8D34\u4E86\u65B0\u5206\u7C7B\u8BF4\u660E\uFF0C\u4E00\u53EA\u7EB8\u676F\u8FD8\u7559\u7740\u534A\u676F\u996E\u6599\u3002", "\u5148\u5012\u7A7A\u996E\u6599\u518D\u6309\u89C4\u5B9A\u6295\u653E", "\u67E5\u770B\u5F53\u5730\u5206\u7C7B\u8BF4\u660E"],
          ["\u793E\u533A\u5408\u5531\u56E2\u7F3A\u4E00\u4F4D\u7FFB\u8C31\u7684\u4EBA\uFF0C\u94A2\u7434\u4E0A\u653E\u7740\u5939\u6EE1\u4FBF\u7B7E\u7684\u4E50\u8C31\u3002", "\u62A5\u540D\u5E2E\u5FD9\u7FFB\u8C31", "\u8BE2\u95EE\u6392\u7EC3\u65F6\u95F4\u518D\u51B3\u5B9A"],
          ["\u83DC\u644A\u8001\u677F\u591A\u627E\u4E86\u4E00\u679A\u786C\u5E01\uFF0C\u96F6\u94B1\u8FD8\u8EBA\u5728\u638C\u5FC3\u3002", "\u5F53\u9762\u628A\u786C\u5E01\u9000\u56DE\u53BB", "\u5148\u548C\u8001\u677F\u6838\u5BF9\u4EF7\u683C"],
          ["\u90BB\u5C45\u5BB6\u7684\u5305\u88F9\u88AB\u8BEF\u653E\u5728\u4F60\u95E8\u524D\uFF0C\u6807\u7B7E\u4E0A\u7684\u95E8\u724C\u53EA\u5DEE\u4E00\u4F4D\u3002", "\u6572\u95E8\u4EA4\u8FD8\u5305\u88F9", "\u8054\u7CFB\u5FEB\u9012\u5458\u786E\u8BA4\u6295\u9012"],
          ["\u516C\u5171\u82B1\u56ED\u7684\u6C34\u7BA1\u63A5\u5934\u6F0F\u6C34\uFF0C\u6CE5\u571F\u5DF2\u7ECF\u6F2B\u5230\u6B65\u9053\u8FB9\u3002", "\u5173\u95ED\u9644\u8FD1\u6C34\u9600\u5E76\u901A\u77E5\u7BA1\u7406\u8005", "\u5728\u65C1\u63D0\u9192\u8DEF\u4EBA\u7ED5\u5F00\u6E7F\u6ED1\u5904"],
          ["\u5FD7\u613F\u6D3B\u52A8\u9700\u8981\u642C\u4E66\uFF0C\u767B\u8BB0\u8868\u4E0A\u8FD8\u6709\u6574\u7406\u76EE\u5F55\u7684\u5C97\u4F4D\u3002", "\u9009\u62E9\u6574\u7406\u76EE\u5F55", "\u8BE2\u95EE\u642C\u4E66\u7684\u91CD\u91CF\u540E\u518D\u62A5\u540D"],
          ["\u9547\u4E0A\u5F00\u4F1A\u8BA8\u8BBA\u65B0\u5EFA\u505C\u8F66\u573A\uFF0C\u9644\u8FD1\u5C45\u6C11\u62C5\u5FC3\u8001\u6811\u88AB\u79FB\u8D70\u3002", "\u67E5\u9605\u516C\u5F00\u7684\u65BD\u5DE5\u56FE\u7EB8", "\u5728\u4F1A\u4E0A\u63D0\u51FA\u4FDD\u7559\u6811\u6728\u7684\u5EFA\u8BAE"],
          ["\u4E8C\u624B\u5E02\u573A\u7684\u6536\u97F3\u673A\u80FD\u4EAE\u706F\uFF0C\u5356\u5BB6\u5374\u4E0D\u786E\u5B9A\u7535\u6C60\u4ED3\u662F\u5426\u6F0F\u6DB2\u3002", "\u6253\u5F00\u7535\u6C60\u4ED3\u68C0\u67E5", "\u8BF7\u5356\u5BB6\u6F14\u793A\u63A5\u6536\u529F\u80FD"],
          ["\u8F66\u7AD9\u5E7F\u64AD\u4E34\u65F6\u66F4\u6539\u7AD9\u53F0\uFF0C\u62FF\u7740\u7EB8\u7968\u7684\u65C5\u5BA2\u8FD8\u5728\u539F\u5904\u7B49\u5019\u3002", "\u63D0\u9192\u8EAB\u8FB9\u7684\u4EBA\u67E5\u770B\u65B0\u7AD9\u53F0", "\u5411\u5DE5\u4F5C\u4EBA\u5458\u786E\u8BA4\u6362\u4E58\u8DEF\u7EBF"],
          ["\u8857\u533A\u4E3E\u529E\u65E7\u8863\u4EA4\u6362\uFF0C\u5165\u53E3\u5904\u8D34\u7740\u6E05\u6D01\u548C\u5B8C\u597D\u7A0B\u5EA6\u7684\u8981\u6C42\u3002", "\u68C0\u67E5\u8863\u7269\u540E\u5206\u7C7B\u6446\u653E", "\u5E2E\u5FD9\u6574\u7406\u5C3A\u7801\u6807\u724C"],
          ["\u793E\u533A\u98DF\u5802\u7684\u83DC\u5355\u6CA1\u6709\u6807\u660E\u8FC7\u654F\u539F\uFF0C\u4E00\u4F4D\u98DF\u5BA2\u505C\u5728\u7A97\u53E3\u524D\u3002", "\u8BF7\u5DE5\u4F5C\u4EBA\u5458\u6838\u5B9E\u914D\u6599", "\u5EFA\u8BAE\u98DF\u5802\u8865\u5145\u6E05\u6670\u6807\u8BC6"],
          ["\u96E8\u540E\u6392\u6C34\u53E3\u88AB\u843D\u53F6\u5835\u4F4F\uFF0C\u79EF\u6C34\u5FEB\u6F2B\u8FC7\u8DEF\u8FB9\u7684\u76F2\u9053\u3002", "\u5411\u5E02\u653F\u70ED\u7EBF\u62A5\u544A\u4F4D\u7F6E", "\u5728\u5B89\u5168\u5904\u63D0\u9192\u884C\u4EBA\u7ED5\u884C"],
          ["\u516C\u5BD3\u7535\u68AF\u91CC\u8D34\u7740\u65BD\u5DE5\u65F6\u95F4\u8868\uFF0C\u8F6E\u6905\u4F7F\u7528\u8005\u9700\u8981\u63D0\u524D\u5B89\u6392\u51FA\u95E8\u3002", "\u8BE2\u95EE\u65BD\u5DE5\u671F\u95F4\u7684\u66FF\u4EE3\u901A\u9053", "\u628A\u786E\u8BA4\u7684\u5B89\u6392\u5206\u4EAB\u7ED9\u4F4F\u6237"],
          ["\u5B66\u6821\u95E8\u53E3\u7684\u6D41\u6D6A\u732B\u8737\u5728\u7EB8\u7BB1\u91CC\uFF0C\u7EB8\u7BB1\u5DF2\u7ECF\u88AB\u96E8\u6DCB\u8F6F\u3002", "\u8054\u7CFB\u5F53\u5730\u52A8\u7269\u6551\u52A9\u7EC4\u7EC7", "\u5728\u5B89\u5168\u5904\u6682\u653E\u5E72\u71E5\u7684\u7EB8\u7BB1"],
          ["\u793E\u533A\u501F\u7528\u7684\u6298\u53E0\u6905\u5C11\u4E86\u4E00\u6761\u811A\u57AB\uFF0C\u4E0B\u4E00\u573A\u8BB2\u5EA7\u9A6C\u4E0A\u5F00\u59CB\u3002", "\u5C06\u6905\u5B50\u79FB\u5230\u4E00\u65C1\u5E76\u544A\u77E5\u8D1F\u8D23\u4EBA", "\u6362\u4E00\u628A\u7A33\u56FA\u7684\u6905\u5B50"],
          ["\u5E02\u573A\u4E0A\u6709\u4EBA\u9012\u6765\u4E00\u5F20\u52DF\u6350\u4E8C\u7EF4\u7801\uFF0C\u6536\u6B3E\u65B9\u7684\u4FE1\u606F\u5199\u5F97\u5F88\u5C0F\u3002", "\u5148\u6838\u5B9E\u7EC4\u7EC7\u548C\u52DF\u6350\u7528\u9014", "\u8BE2\u95EE\u662F\u5426\u6709\u516C\u5F00\u7684\u6350\u6B3E\u6E20\u9053"],
          ["\u90BB\u91CC\u7FA4\u91CC\u6709\u4EBA\u8BF4\u6865\u6881\u5C01\u95ED\uFF0C\u7167\u7247\u4E0A\u5374\u6CA1\u6709\u62CD\u5230\u8DEF\u724C\u3002", "\u67E5\u770B\u4EA4\u901A\u90E8\u95E8\u7684\u901A\u77E5", "\u8BF7\u53D1\u6D88\u606F\u7684\u4EBA\u8865\u5145\u5730\u70B9"],
          ["\u793E\u533A\u83DC\u56ED\u91CC\u7684\u756A\u8304\u719F\u4E86\uFF0C\u8F6E\u503C\u8868\u4E0A\u8D1F\u8D23\u91C7\u6458\u7684\u4EBA\u4ECA\u5929\u8BF7\u5047\u3002", "\u8BE2\u95EE\u7BA1\u7406\u5458\u5982\u4F55\u5206\u914D", "\u5E2E\u5FD9\u91C7\u6458\u5E76\u8BB0\u5F55\u6570\u91CF"],
          ["\u6F14\u51FA\u7ED3\u675F\u540E\uFF0C\u524D\u6392\u89C2\u4F17\u53D1\u73B0\u5EA7\u4F4D\u4E0B\u6709\u4E00\u652F\u9057\u843D\u7684\u624B\u6756\u3002", "\u4EA4\u7ED9\u573A\u9986\u5DE5\u4F5C\u4EBA\u5458", "\u7559\u5728\u539F\u5904\u7B49\u5DE5\u4F5C\u4EBA\u5458\u767B\u8BB0"],
          ["\u516C\u5171\u6D17\u8863\u623F\u53EA\u5269\u4E00\u53F0\u673A\u5668\uFF0C\u4E0B\u4E00\u4F4D\u4F4F\u6237\u62B1\u7740\u4E00\u7BEE\u5A74\u513F\u8863\u670D\u3002", "\u5546\u91CF\u8C01\u5148\u4F7F\u7528", "\u7EA6\u5B9A\u7ED3\u675F\u540E\u901A\u77E5\u5BF9\u65B9"],
          ["\u8DEF\u8FB9\u644A\u7684\u7EB8\u888B\u7834\u4E86\uFF0C\u51E0\u4E2A\u6A59\u5B50\u6EDA\u5230\u4EBA\u884C\u9053\u4E0A\u3002", "\u5E2E\u644A\u4E3B\u6361\u8D77\u6A59\u5B50", "\u6276\u4F4F\u644A\u67B6\u8BA9\u884C\u4EBA\u5148\u901A\u8FC7"],
          ["\u8857\u9053\u5F81\u96C6\u516C\u4EA4\u7EBF\u8DEF\u610F\u89C1\uFF0C\u8868\u683C\u8BE2\u95EE\u6700\u5E38\u4F7F\u7528\u7684\u7AD9\u70B9\u548C\u65F6\u6BB5\u3002", "\u586B\u5199\u81EA\u5DF1\u7684\u51FA\u884C\u9700\u6C42", "\u5E2E\u4E0D\u719F\u6089\u8868\u683C\u7684\u90BB\u5C45\u4E86\u89E3\u586B\u5199\u65B9\u6CD5"],
          ["\u516C\u56ED\u91CC\u7684\u957F\u6905\u88AB\u9E1F\u7CAA\u5F04\u810F\uFF0C\u65C1\u8FB9\u4E00\u4F4D\u8001\u4EBA\u6B63\u51C6\u5907\u5750\u4E0B\u3002", "\u63D0\u9192\u8001\u4EBA\u6362\u4E2A\u4F4D\u7F6E", "\u5411\u516C\u56ED\u7BA1\u7406\u5904\u53CD\u6620"],
          ["\u793E\u533A\u53A8\u623F\u51C6\u5907\u5171\u4EAB\u665A\u9910\uFF0C\u6709\u4EBA\u63D0\u51FA\u7D20\u98DF\u8005\u4E5F\u9700\u8981\u5355\u72EC\u7684\u9910\u5177\u3002", "\u5E2E\u5FD9\u6807\u8BB0\u7D20\u98DF\u9910\u5177", "\u8BE2\u95EE\u53A8\u5E08\u98DF\u6750\u548C\u5668\u5177\u5982\u4F55\u5206\u5F00"],
          ["\u66B4\u96E8\u8FC7\u540E\uFF0C\u5DF7\u53E3\u7684\u4FBF\u5229\u5E97\u8D34\u51FA\u8425\u4E1A\u65F6\u95F4\u53D8\u66F4\uFF0C\u51B0\u67DC\u8FD8\u5728\u6062\u590D\u5236\u51B7\u3002", "\u8BE2\u95EE\u9700\u8981\u51B7\u85CF\u7684\u5546\u54C1\u662F\u5426\u5B89\u5168", "\u544A\u8BC9\u8D76\u6765\u7684\u90BB\u5C45\u65B0\u7684\u8425\u4E1A\u65F6\u95F4"],
          ["\u535A\u7269\u9986\u514D\u8D39\u5F00\u653E\u65E5\uFF0C\u4EBA\u7FA4\u5728\u4E00\u5E45\u5C0F\u753B\u524D\u6392\u6210\u4E86\u5F2F\u5F2F\u7684\u961F\u4F0D\u3002"],
          ["\u65E9\u5E02\u6536\u644A\u65F6\uFF0C\u6E05\u6D01\u5DE5\u7528\u7AF9\u626B\u5E1A\u628A\u83DC\u53F6\u62E2\u6210\u4E00\u5C0F\u5806\u3002"],
          ["\u793E\u533A\u5899\u4E0A\u65B0\u8D34\u7684\u5BFB\u7269\u542F\u4E8B\u4E0B\u9762\uFF0C\u6709\u4EBA\u7528\u94C5\u7B14\u5199\u4E86\u5931\u4E3B\u7684\u8054\u7CFB\u7535\u8BDD\u3002"],
          ["\u6E21\u8239\u9760\u5CB8\uFF0C\u8239\u5458\u5148\u653E\u4E0B\u8E0F\u677F\uFF0C\u5CB8\u4E0A\u7684\u4EBA\u9000\u5F00\u4E00\u6761\u901A\u9053\u3002"],
          ["\u516C\u5171\u9605\u89C8\u5BA4\u91CC\uFF0C\u7FFB\u62A5\u7EB8\u7684\u58F0\u97F3\u548C\u5899\u4E0A\u8001\u949F\u7684\u6EF4\u7B54\u58F0\u4EA4\u66FF\u54CD\u8D77\u3002"],
          ["\u8857\u8FB9\u4FEE\u4F1E\u644A\u652F\u8D77\u4E86\u84DD\u8272\u906E\u9633\u68DA\uFF0C\u4F1E\u9AA8\u5728\u5DE5\u5177\u76D2\u91CC\u6392\u6210\u4E00\u675F\u3002"],
          ["\u5E7F\u573A\u4E0A\u7684\u821E\u8E48\u8BFE\u7ED3\u675F\u540E\uFF0C\u97F3\u7BB1\u88AB\u88C5\u8FDB\u7F1D\u8865\u8FC7\u7684\u5E03\u888B\u3002"],
          ["\u793E\u533A\u516C\u544A\u680F\u65C1\u5F00\u4E86\u4E00\u682A\u5C0F\u82B1\uFF0C\u82B1\u74E3\u63A2\u51FA\u7816\u7F1D\u4E0D\u5230\u4E00\u6307\u957F\u3002"],
          ["\u516C\u4EA4\u53F8\u673A\u5728\u7EC8\u70B9\u7AD9\u6361\u8D77\u8F66\u53A2\u91CC\u7684\u624B\u5957\uFF0C\u4EA4\u5230\u4E86\u5931\u7269\u62DB\u9886\u5904\u3002"],
          ["\u96C6\u5E02\u4E0A\u7684\u79E4\u7823\u88AB\u64E6\u5F97\u53D1\u4EAE\uFF0C\u5356\u8C46\u8150\u7684\u4EBA\u628A\u627E\u96F6\u653E\u8FDB\u5C0F\u74F7\u789F\u3002"],
          ["\u96E8\u68DA\u4E0B\u7B49\u96E8\u7684\u4EBA\u5404\u81EA\u632A\u4E86\u4E00\u6B65\uFF0C\u7ED9\u65B0\u6765\u7684\u4EBA\u817E\u51FA\u5E72\u71E5\u7684\u4F4D\u7F6E\u3002"],
          ["\u8857\u9053\u6E05\u626B\u540E\uFF0C\u843D\u53F6\u88C5\u6EE1\u7EB8\u888B\uFF0C\u888B\u53E3\u7528\u9EBB\u7EF3\u677E\u677E\u7CFB\u4F4F\u3002"],
          ["\u793E\u533A\u620F\u53F0\u8BD5\u706F\u65F6\uFF0C\u4E00\u675F\u6696\u5149\u7167\u4EAE\u4E86\u5E55\u5E03\u4E0A\u7684\u8936\u76B1\u3002"],
          ["\u8F6E\u6E21\u4E0A\u7684\u4EBA\u628A\u81EA\u884C\u8F66\u4F9D\u6B21\u505C\u597D\uFF0C\u8F66\u94C3\u5076\u5C14\u968F\u6C34\u6CE2\u8F7B\u54CD\u3002"],
          ["\u5FD7\u613F\u8005\u5728\u5730\u56FE\u4E0A\u8D34\u4E86\u4E00\u4E2A\u7EA2\u70B9\uFF0C\u6807\u51FA\u65B0\u5F00\u653E\u7684\u996E\u6C34\u5904\u3002"],
          ["\u90AE\u5C40\u95E8\u53E3\u7684\u957F\u6905\u4E0A\uFF0C\u6709\u4EBA\u501F\u7740\u9633\u5149\u4ED4\u7EC6\u586B\u5199\u5BC4\u4EF6\u5730\u5740\u3002"],
          ["\u516C\u56ED\u91CC\u7684\u68CB\u5C40\u6563\u4E86\uFF0C\u6700\u540E\u4E00\u9897\u68CB\u5B50\u88AB\u88C5\u56DE\u78E8\u65E7\u7684\u6728\u76D2\u3002"],
          ["\u4FEE\u8DEF\u5DE5\u4EBA\u5728\u6E7F\u6C34\u6CE5\u65C1\u56F4\u597D\u62A4\u680F\uFF0C\u544A\u793A\u4E0A\u5199\u7740\u7ED5\u884C\u65B9\u5411\u3002"],
          ["\u793E\u533A\u97F3\u4E50\u4F1A\u7684\u6700\u540E\u4E00\u9996\u6B4C\u7ED3\u675F\uFF0C\u5B69\u5B50\u4EEC\u628A\u6298\u53E0\u6905\u63A8\u56DE\u5899\u8FB9\u3002"],
          ["\u6E05\u6668\u7684\u62A5\u644A\u521A\u5F00\u95E8\uFF0C\u8001\u677F\u7528\u77F3\u5757\u538B\u4F4F\u6700\u4E0A\u9762\u90A3\u4EFD\u62A5\u7EB8\u3002"],
          ["\u56FE\u4E66\u9986\u95E8\u53E3\u7684\u5761\u9053\u65C1\uFF0C\u4E00\u4E1B\u8FF7\u8FED\u9999\u88AB\u4FEE\u526A\u5F97\u6574\u6574\u9F50\u9F50\u3002"],
          ["\u8857\u533A\u505C\u7535\u6F14\u7EC3\u65F6\uFF0C\u697C\u9053\u91CC\u7684\u5E94\u6025\u706F\u4E00\u76CF\u63A5\u4E00\u76CF\u4EAE\u8D77\u6765\u3002"],
          ["\u83DC\u5E02\u573A\u7684\u644A\u4E3B\u628A\u591A\u4F59\u7684\u7EB8\u7BB1\u53E0\u5E73\uFF0C\u7559\u7ED9\u6536\u5E9F\u54C1\u7684\u4EBA\u5E26\u8D70\u3002"],
          ["\u8282\u65E5\u8FC7\u540E\uFF0C\u5E7F\u573A\u65D7\u7EF3\u4E0A\u7684\u5C0F\u65D7\u88AB\u89E3\u4E0B\uFF0C\u6309\u989C\u8272\u53E0\u8FDB\u7BB1\u5B50\u3002"],
          ["\u793E\u533A\u7559\u8A00\u677F\u4E0A\u6709\u4EBA\u5199\u4E86\u611F\u8C22\uFF0C\u8C22\u90A3\u4F4D\u96E8\u5929\u5E2E\u5FD9\u6276\u8F66\u7684\u964C\u751F\u4EBA\u3002"]
        ]
      };
      const extraStories = typeof STORIES2 !== "undefined" ? STORIES2 : root.STORIES2;
      if (extraStories) Object.entries(extraStories).forEach(([domain, rows]) => rows.forEach((row, i) => addNewStory(domain, row, i, domain + "_x" + i)));
      const eraStories = {
        past: [
          ["society", "\u7CAE\u5E97\u95E8\u524D\u6392\u8D77\u957F\u961F\uFF0C\u90BB\u5C45\u66FF\u8D76\u65E9\u73ED\u7684\u4EBA\u7559\u610F\u7740\u961F\u4F0D\u79FB\u52A8\u3002", "\u5E2E\u90BB\u5C45\u4EE3\u4E70\u6E05\u5355\u4E0A\u7684\u7CAE\u98DF", "\u966A\u8001\u4EBA\u628A\u5E03\u888B\u642C\u56DE\u5BB6"],
          ["career", "\u5382\u623F\u91CC\u65B0\u88C5\u7684\u673A\u5668\u8FD8\u6CA1\u6709\u8BF4\u660E\u4E66\uFF0C\u5E08\u5085\u7528\u7C89\u7B14\u5728\u5730\u4E0A\u753B\u51FA\u64CD\u4F5C\u987A\u5E8F\u3002", "\u8DDF\u7740\u5E08\u5085\u8BB0\u5F55\u6B65\u9AA4", "\u5148\u68C0\u67E5\u673A\u5668\u7684\u5B89\u5168\u6321\u677F"],
          ["society", "\u516C\u5171\u6C34\u7AD9\u7684\u6C34\u9F99\u5934\u574F\u4E86\uFF0C\u5C45\u6C11\u63D0\u7740\u6876\u7B49\u7EF4\u4FEE\u5DE5\u8D76\u6765\u3002", "\u5E2E\u5FD9\u901A\u77E5\u7BA1\u7406\u4EBA\u5458", "\u628A\u5907\u7528\u6C34\u5206\u7ED9\u9644\u8FD1\u4F4F\u6237"],
          ["career", "\u5355\u4F4D\u5206\u914D\u5BBF\u820D\uFF0C\u8D70\u5ECA\u5C3D\u5934\u7684\u623F\u95F4\u7A97\u6237\u671D\u5317\uFF0C\u5374\u79BB\u8F66\u95F4\u5F88\u8FD1\u3002", "\u5148\u53BB\u770B\u770B\u623F\u95F4", "\u548C\u540C\u4E8B\u5546\u91CF\u901A\u52E4\u5B89\u6392"],
          ["society", "\u9547\u4E0A\u7684\u7B2C\u4E00\u6761\u67CF\u6CB9\u8DEF\u901A\u8F66\uFF0C\u5B69\u5B50\u4EEC\u8E72\u5728\u8DEF\u8FB9\u6570\u7ECF\u8FC7\u7684\u8F66\u8F86\u3002"],
          ["career", "\u5DE5\u5382\u5F00\u59CB\u8BD5\u884C\u8BA1\u4EF6\u5DE5\u8D44\uFF0C\u73ED\u7EC4\u5728\u5348\u4F11\u65F6\u6838\u5BF9\u65B0\u8D34\u51FA\u7684\u8BA1\u7B97\u8868\u3002", "\u8BE2\u95EE\u8BA1\u4EF6\u6807\u51C6", "\u548C\u540C\u4E8B\u4E00\u8D77\u6838\u7B97\u5DE5\u65F6"],
          ["society", "\u4F9B\u9500\u67DC\u53F0\u65B0\u5230\u4E00\u6279\u642A\u74F7\u676F\uFF0C\u552E\u8D27\u5458\u9010\u4E2A\u68C0\u67E5\u676F\u6CBF\u7684\u7F3A\u53E3\u3002"],
          ["career", "\u8F66\u95F4\u505C\u7535\uFF0C\u5DE5\u4EBA\u4EEC\u628A\u534A\u6210\u54C1\u642C\u5230\u7A97\u8FB9\uFF0C\u501F\u7740\u65E5\u5149\u68C0\u67E5\u5C3A\u5BF8\u3002"],
          ["society", "\u8857\u533A\u8BBE\u7ACB\u591C\u6821\uFF0C\u8BC6\u5B57\u8BFE\u7684\u9ED1\u677F\u88AB\u5B89\u5728\u65E7\u4ED3\u5E93\u7684\u4E00\u9762\u5899\u4E0A\u3002", "\u62A5\u540D\u53C2\u52A0\u665A\u8BFE", "\u5E2E\u8001\u5E08\u642C\u6765\u957F\u51F3"],
          ["career", "\u4E00\u5C01\u8C03\u5F80\u65B0\u5DE5\u4E1A\u533A\u7684\u901A\u77E5\u9001\u5230\u624B\u91CC\uFF0C\u90A3\u91CC\u5C1A\u65E0\u76F4\u8FBE\u7684\u516C\u4EA4\u8F66\u3002", "\u5148\u6253\u542C\u4F4F\u5BBF\u6761\u4EF6", "\u5411\u5BB6\u4EBA\u5546\u91CF\u642C\u8FC1\u65F6\u95F4"],
          ["society", "\u6536\u97F3\u673A\u91CC\u4F20\u51FA\u5E02\u573A\u5F00\u653E\u7684\u6D88\u606F\uFF0C\u8857\u53E3\u6709\u4EBA\u8BD5\u7740\u6446\u51FA\u81EA\u5BB6\u505A\u7684\u7BEE\u5B50\u3002"],
          ["career", "\u96C6\u4F53\u98DF\u5802\u8C03\u6574\u5F00\u996D\u65F6\u95F4\uFF0C\u665A\u73ED\u5DE5\u4EBA\u62C5\u5FC3\u4E0B\u5DE5\u540E\u53EA\u80FD\u5403\u51B7\u996D\u3002", "\u5411\u98DF\u5802\u53CD\u6620\u665A\u73ED\u9700\u6C42", "\u7EDF\u8BA1\u665A\u73ED\u4EBA\u6570\u518D\u63D0\u51FA\u5EFA\u8BAE"],
          ["society", "\u5C45\u6C11\u51D1\u94B1\u4FEE\u8865\u901A\u5F80\u6E21\u53E3\u7684\u6728\u6865\uFF0C\u6728\u677F\u4E00\u5757\u5757\u6652\u5728\u5CB8\u8FB9\u3002", "\u53C2\u52A0\u5468\u672B\u4FEE\u6865", "\u5E2E\u5FD9\u6E05\u70B9\u6350\u51FA\u7684\u6728\u6599"],
          ["career", "\u5E08\u5085\u9000\u4F11\u524D\u628A\u4E00\u672C\u6CBE\u6EE1\u673A\u6CB9\u7684\u7EF4\u4FEE\u8BB0\u5F55\u4EA4\u7ED9\u4E86{name}\u3002"],
          ["society", "\u65B0\u5EFA\u7684\u8BCA\u6240\u53EA\u6709\u4E00\u95F4\u5019\u8BCA\u5BA4\uFF0C\u6751\u6C11\u81EA\u5E26\u5C0F\u51F3\u5750\u5728\u95E8\u5916\u7B49\u5019\u3002"],
          ["career", "\u6539\u9769\u540E\u7684\u7B2C\u4E00\u573A\u62DB\u8058\u4F1A\u6324\u6EE1\u4E86\u4EBA\uFF0C\u516C\u544A\u680F\u4E0A\u7684\u5C97\u4F4D\u88AB\u6284\u8FDB\u8BB8\u591A\u7B14\u8BB0\u672C\u3002", "\u6392\u961F\u8BE2\u95EE\u5C97\u4F4D\u8981\u6C42", "\u5148\u6574\u7406\u81EA\u5DF1\u7684\u5DE5\u4F5C\u7ECF\u5386"],
          ["society", "\u51AC\u5929\u7684\u71C3\u6599\u6309\u6237\u53D1\u653E\uFF0C\u90BB\u5C45\u63A8\u7740\u677F\u8F66\u4ECE\u4ED3\u5E93\u8FD0\u56DE\u7164\u5757\u3002"],
          ["career", "\u56FD\u8425\u5546\u5E97\u6539\u6362\u7ECF\u8425\u65B9\u5F0F\uFF0C\u552E\u8D27\u5458\u4EEC\u6B63\u5728\u5B66\u4E60\u600E\u6837\u81EA\u5DF1\u76D8\u70B9\u8D27\u7269\u3002", "\u5411\u6709\u7ECF\u9A8C\u7684\u4EBA\u8BF7\u6559", "\u548C\u540C\u4E8B\u91CD\u65B0\u6574\u7406\u8D26\u672C"],
          ["society", "\u4E00\u53F0\u516C\u5171\u7535\u89C6\u653E\u5728\u5E7F\u573A\uFF0C\u8F6C\u64AD\u7ED3\u675F\u540E\u4EBA\u7FA4\u4ECD\u56F4\u7740\u8BA8\u8BBA\u3002"],
          ["career", "\u65B0\u5EFA\u7EBA\u7EC7\u5382\u62DB\u6536\u5B66\u5F92\uFF0C\u9762\u8BD5\u65F6\u8981\u8FA8\u8BA4\u51E0\u79CD\u4E0D\u540C\u7C97\u7EC6\u7684\u7EB1\u7EBF\u3002", "\u5411\u5DE5\u4EBA\u8BF7\u6559\u8FA8\u8BA4\u65B9\u6CD5", "\u62A5\u540D\u53C2\u52A0\u5B66\u5F92\u8003\u6838"]
        ],
        future: [
          ["career", "\u534F\u4F5C\u7CFB\u7EDF\u4E3A\u8BBE\u8BA1\u56FE\u6807\u51FA\u6750\u6599\u6D6A\u8D39\uFF0C{name}\u53D1\u73B0\u5B83\u6F0F\u7B97\u4E86\u7EF4\u4FEE\u7A7A\u95F4\u3002", "\u8865\u5145\u7EF4\u4FEE\u6761\u4EF6\u91CD\u65B0\u8BA1\u7B97", "\u8BF7\u540C\u4E8B\u5171\u540C\u68C0\u67E5\u56FE\u7EB8"],
          ["society", "\u9177\u6691\u9884\u8B66\u54CD\u8D77\uFF0C\u793E\u533A\u5F00\u653E\u5730\u4E0B\u4E58\u51C9\u5BA4\uFF0C\u95E8\u53E3\u6446\u7740\u996E\u6C34\u548C\u5145\u7535\u8BBE\u5907\u3002", "\u5E2E\u90BB\u5C45\u4E86\u89E3\u5F00\u653E\u65F6\u95F4", "\u534F\u52A9\u767B\u8BB0\u9700\u8981\u63A5\u9001\u7684\u4EBA"],
          ["career", "\u8FDC\u7A0B\u6C89\u6D78\u4F1A\u8BAE\u91CC\uFF0C\u4E00\u4F4D\u540C\u4E8B\u7684\u865A\u62DF\u5EA7\u4F4D\u7A81\u7136\u7A7A\u4E86\uFF0C\u7F51\u7EDC\u63D0\u793A\u5F53\u5730\u6B63\u5728\u9650\u7535\u3002", "\u6539\u7528\u4F4E\u5E26\u5BBD\u7EE7\u7EED\u8BA8\u8BBA", "\u8BB0\u5F55\u95EE\u9898\u7B49\u5F85\u540C\u4E8B\u6062\u590D\u8FDE\u63A5"],
          ["society", "\u6D77\u6C34\u6DA8\u6F6E\u65F6\uFF0C\u79FB\u52A8\u95F8\u95E8\u7F13\u7F13\u5408\u62E2\uFF0C\u7801\u5934\u5546\u8D29\u63D0\u524D\u6536\u8D77\u644A\u4F4D\u3002"],
          ["career", "\u81EA\u52A8\u7FFB\u8BD1\u628A\u5BA2\u6237\u7684\u73A9\u7B11\u8BD1\u6210\u4E86\u6295\u8BC9\uFF0C\u4F1A\u8BAE\u6C14\u6C1B\u4E00\u65F6\u7D27\u5F20\u3002", "\u8BF7\u5BA2\u6237\u89E3\u91CA\u539F\u610F", "\u6838\u5BF9\u5F55\u97F3\u5E76\u66F4\u6B63\u7EAA\u8981"],
          ["society", "\u793E\u533A\u82B1\u56ED\u6362\u79CD\u8010\u65F1\u4F5C\u7269\uFF0C\u5C45\u6C11\u5728\u906E\u9633\u7F51\u4E0B\u8BB0\u5F55\u6BCF\u5757\u5730\u7684\u7528\u6C34\u91CF\u3002", "\u5E2E\u5FD9\u5B89\u88C5\u6EF4\u704C\u7BA1", "\u8BB0\u5F55\u4E0D\u540C\u4F5C\u7269\u7684\u751F\u957F\u60C5\u51B5"],
          ["career", "\u65B0\u6765\u7684\u52A9\u624B\u80FD\u8FC5\u901F\u6574\u7406\u6863\u6848\uFF0C\u5374\u65E0\u6CD5\u5224\u65AD\u54EA\u4E9B\u8BBF\u8C08\u5185\u5BB9\u4E0D\u5E94\u516C\u5F00\u3002", "\u5236\u5B9A\u8BBF\u95EE\u6743\u9650\u6E05\u5355", "\u9010\u4EFD\u590D\u6838\u654F\u611F\u6750\u6599"],
          ["society", "\u957F\u5BFF\u95E8\u8BCA\u5BC4\u6765\u4E00\u4EFD\u591A\u5E74\u5065\u5EB7\u8BB0\u5F55\uFF0C\u533B\u751F\u5EFA\u8BAE\u7ED3\u5408\u4E2A\u4EBA\u610F\u613F\u8C03\u6574\u968F\u8BBF\u8BA1\u5212\u3002", "\u5E26\u7740\u95EE\u9898\u9884\u7EA6\u54A8\u8BE2", "\u5148\u6574\u7406\u81EA\u5DF1\u91CD\u89C6\u7684\u751F\u6D3B\u76EE\u6807"],
          ["career", "\u7269\u6D41\u673A\u5668\u4EBA\u505C\u5728\u79EF\u6C34\u8DEF\u53E3\uFF0C\u8C03\u5EA6\u5458\u901A\u8FC7\u753B\u9762\u5BFB\u627E\u5B89\u5168\u7ED5\u884C\u8DEF\u7EBF\u3002"],
          ["society", "\u65E7\u697C\u52A0\u88C5\u9694\u70ED\u5916\u5899\uFF0C\u65BD\u5DE5\u671F\u95F4\u5C45\u6C11\u628A\u76C6\u683D\u6682\u65F6\u642C\u5230\u5171\u4EAB\u8D70\u5ECA\u3002"],
          ["career", "\u56E2\u961F\u8BA9\u7CFB\u7EDF\u751F\u6210\u591A\u4E2A\u65B9\u6848\uFF0C\u6700\u7EC8\u8BC4\u5BA1\u4ECD\u8981\u89E3\u91CA\u6BCF\u4E2A\u65B9\u6848\u5BF9\u5C45\u6C11\u7684\u5F71\u54CD\u3002", "\u6838\u5BF9\u53D7\u5F71\u54CD\u4EBA\u7FA4\u7684\u53CD\u9988", "\u8865\u5145\u65B9\u6848\u65E0\u6CD5\u8986\u76D6\u7684\u60C5\u51B5"],
          ["society", "\u6D2A\u6C34\u6F14\u7EC3\u5F53\u5929\uFF0C\u5B66\u6821\u7684\u5C4B\u9876\u5E73\u53F0\u53D8\u6210\u4E34\u65F6\u96C6\u5408\u70B9\uFF0C\u5B69\u5B50\u4EEC\u7EC3\u4E60\u8FA8\u8BA4\u8DEF\u7EBF\u3002", "\u966A\u5BB6\u4EBA\u719F\u6089\u907F\u9669\u8DEF\u7EBF", "\u5411\u7EC4\u7EC7\u8005\u63D0\u51FA\u65E0\u969C\u788D\u5EFA\u8BAE"],
          ["career", "\u865A\u62DF\u529E\u516C\u5BA4\u91CD\u73B0\u4E86\u65E7\u5382\u623F\u7684\u7A97\u666F\uFF0C\u9000\u4F11\u5458\u5DE5\u53D7\u9080\u8BB2\u89E3\u66FE\u7ECF\u7684\u751F\u4EA7\u6D41\u7A0B\u3002"],
          ["society", "\u8857\u533A\u5171\u4EAB\u7535\u6C60\u5728\u591C\u95F4\u4F4E\u4EF7\u5145\u7535\uFF0C\u5C4F\u5E55\u663E\u793A\u4ECA\u5929\u8FD8\u5269\u591A\u5C11\u5907\u7528\u7535\u91CF\u3002"],
          ["career", "\u4E00\u9879\u8FDC\u7A0B\u7EF4\u4FEE\u9700\u8981\u89E6\u89C9\u624B\u5957\uFF0C\u73B0\u573A\u5DE5\u4EBA\u63D0\u9192\u64CD\u4F5C\u53F0\u8FB9\u7F18\u6BD4\u6A21\u578B\u4E2D\u66F4\u7A84\u3002", "\u6839\u636E\u73B0\u573A\u53CD\u9988\u8C03\u6574\u52A8\u4F5C", "\u6682\u505C\u64CD\u4F5C\u5E76\u66F4\u65B0\u6A21\u578B"],
          ["society", "\u57CE\u5E02\u628A\u5E9F\u5F03\u505C\u8F66\u573A\u6539\u6210\u96E8\u6C34\u82B1\u56ED\uFF0C\u66B4\u96E8\u540E\u6C34\u6CBF\u7740\u6D45\u6C9F\u6162\u6162\u6E17\u5165\u5730\u4E0B\u3002"],
          ["career", "\u5065\u5EB7\u76D1\u6D4B\u8BBE\u5907\u63D0\u9192\u8FDE\u7EED\u5DE5\u4F5C\u8FC7\u4E45\uFF0C\u9879\u76EE\u4EA4\u4ED8\u5374\u53EA\u5269\u6700\u540E\u4E00\u9879\u68C0\u67E5\u3002", "\u5B89\u6392\u540C\u4E8B\u63A5\u624B\u68C0\u67E5", "\u4F11\u606F\u540E\u518D\u590D\u6838\u4EA4\u4ED8\u6E05\u5355"],
          ["society", "\u516C\u5BD3\u7684\u7A7A\u6C14\u8FC7\u6EE4\u7CFB\u7EDF\u68C0\u4FEE\uFF0C\u697C\u9053\u5C4F\u5E55\u9010\u5C42\u663E\u793A\u4F55\u65F6\u53EF\u4EE5\u5F00\u7A97\u3002"],
          ["career", "\u7B97\u6CD5\u63A8\u8350\u7684\u6392\u73ED\u8868\u9057\u6F0F\u4E86\u7167\u62A4\u9700\u6C42\uFF0C\u51E0\u540D\u5458\u5DE5\u63D0\u51FA\u8C03\u6574\u3002", "\u6536\u96C6\u5927\u5BB6\u7684\u53EF\u7528\u65F6\u6BB5", "\u8981\u6C42\u91CD\u65B0\u8BA1\u7B97\u5E76\u4EBA\u5DE5\u590D\u6838"],
          ["society", "\u8DE8\u57CE\u63A2\u671B\u65F6\uFF0C\u5168\u606F\u5F71\u50CF\u8BA9\u8FDC\u65B9\u7684\u5BB6\u4EBA\u5750\u5728\u9910\u684C\u65C1\uFF0C\u5B69\u5B50\u4ECD\u628A\u751C\u70B9\u7559\u4E86\u4E00\u4EFD\u3002"]
        ]
      };
      Object.entries(eraStories).forEach(([era, rows]) => rows.forEach(([domain, ...row], i) => addNewStory(domain, row, i, "era_" + era + "_" + i, era)));
      events.push(
        { id: "memory_father_help", domain: "family", ageLo: 18, ageHi: 90, weight: 5, cond: { npcMemory: "family_0_a" }, text: "{father}\u62FF\u51FA\u90A3\u8F86\u4FEE\u597D\u7684\u81EA\u884C\u8F66\uFF0C\u7B11\u7740\u8BF4\u8FD8\u8BB0\u5F97\u4F60\u966A\u4ED6\u627E\u87BA\u4E1D\u7684\u4E0B\u5348\u3002", effects: { h: 2, so: 2 } },
        { id: "memory_father_leave", domain: "family", ageLo: 18, ageHi: 90, weight: 5, cond: { npcMemory: "family_0_b" }, text: "{father}\u518D\u6B21\u4FEE\u8F66\u65F6\u9ED8\u9ED8\u6536\u8D77\u5DE5\u5177\uFF0C\u63D0\u8D77\u4E0A\u6B21\u72EC\u81EA\u6536\u62FE\u96F6\u4EF6\u7684\u60C5\u666F\u3002", effects: { h: -2 } },
        { id: "memory_mother_copy", domain: "family", ageLo: 18, ageHi: 90, weight: 5, cond: { npcMemory: "family_1_a" }, text: "{mother}\u7FFB\u5F00\u4E00\u8D77\u6284\u5F55\u7684\u83DC\u8C31\uFF0C\u6307\u7740\u6CB9\u6E0D\u65C1\u7684\u65B0\u5B57\u8FF9\u8BB2\u8D77\u5916\u5A46\u505A\u7684\u6C64\u3002", effects: { h: 2, so: 2 } },
        { id: "memory_mother_box", domain: "family", ageLo: 18, ageHi: 90, weight: 5, cond: { npcMemory: "family_1_b" }, text: "{mother}\u642C\u51FA\u90A3\u7BB1\u65E7\u83DC\u8C31\uFF0C\u8BF4\u5F53\u5E74\u4E00\u4E2A\u4EBA\u6574\u7406\u65F6\u6709\u4E9B\u820D\u4E0D\u5F97\u6254\u3002", effects: { h: -2 } },
        { id: "memory_marble", domain: "family", ageLo: 18, ageHi: 90, weight: 5, cond: { npcMemory: "childhood_x0_a" }, text: "\u5BB6\u4EBA\u6574\u7406\u65E7\u6C99\u53D1\u65F6\u627E\u5230\u4E00\u9897\u84DD\u7EB9\u5F39\u73E0\uFF0C\u7B11\u7740\u60F3\u8D77\u4F60\u8DB4\u5728\u5730\u6BEF\u4E0A\u4F38\u957F\u624B\u81C2\u7684\u6837\u5B50\u3002", effects: { h: 2, so: 2 } },
        { id: "memory_tofu", domain: "family", ageLo: 18, ageHi: 90, weight: 5, cond: { npcMemory: "family_x0_a" }, text: "\u5BB6\u4EBA\u7AEF\u6765\u4E00\u76D8\u5207\u6210\u5C0F\u5757\u7684\u8C46\u8150\uFF0C\u8BF4\u8FD9\u6837\u6BCF\u4E2A\u4EBA\u90FD\u80FD\u5C1D\u5230\uFF0C\u7B77\u5B50\u78B0\u5728\u76D8\u6CBF\u53D1\u51FA\u8F7B\u54CD\u3002", effects: { h: 2, so: 2 } }
      );
      events.push(
        { id: "wish_home_0", domain: "family", ageLo: 25, ageHi: 100, weight: 1, text: "\u591A\u5E74\u540E\uFF0C{name}\u56DE\u5230\u4E86\u6545\u4E61\uFF0C\u6CBF\u7740\u65E7\u8857\u8D70\u5230\u66FE\u7ECF\u7684\u5BB6\u95E8\u53E3\u3002", effects: { h: 2 } },
        { id: "wish_home_1", domain: "society", ageLo: 30, ageHi: 100, weight: 1, text: "\u4E00\u6B21\u63A2\u4EB2\u8BA9{name}\u56DE\u5230\u5BB6\u4E61\uFF0C\u8001\u8F66\u7AD9\u65C1\u7684\u6811\u5DF2\u7ECF\u957F\u9AD8\u3002", effects: { h: 1, so: 1 } },
        { id: "wish_home_2", domain: "family", ageLo: 40, ageHi: 110, weight: 1, text: "{name}\u56DE\u5230\u6545\u4E61\u53C2\u52A0\u805A\u4F1A\uFF0C\u5728\u996D\u684C\u4E0A\u542C\u89C1\u4E45\u8FDD\u7684\u4E61\u97F3\u3002", effects: { h: 2 } },
        { id: "wish_book_0", domain: "education", ageLo: 16, ageHi: 100, weight: 1, text: "{name}\u7EC8\u4E8E\u8BFB\u5B8C\u4E86\u90A3\u672C\u4E66\uFF0C\u5728\u5C01\u5E95\u5199\u4E0B\u65E5\u671F\u3002", effects: { sm: 1, h: 1 } },
        { id: "wish_book_1", domain: "education", ageLo: 18, ageHi: 110, weight: 1, text: "\u5B8C\u6210\u5B66\u4E1A\u540E\u7684\u4E00\u4E2A\u96E8\u591C\uFF0C{name}\u8BFB\u5B8C\u4E86\u4E00\u672C\u4E66\uFF0C\u628A\u5B83\u501F\u7ED9\u670B\u53CB\u3002", effects: { sm: 1, so: 1 } },
        { id: "wish_book_2", domain: "education", ageLo: 25, ageHi: 110, weight: 1, text: "{name}\u8BFB\u5B8C\u4E86\u8FD9\u672C\u4E66\uFF0C\u4E5F\u5B8C\u6210\u4E86\u591A\u5E74\u65AD\u7EED\u4FEE\u8BFB\u7684\u8BFE\u7A0B\u3002", effects: { sm: 2 } }
      );
      const echoes = { "\u4EBA\u60C5\u503A": ["\u591A\u5E74\u540E\uFF0C\u6709\u4EBA\u8BB0\u5F97\u4F60\u5F53\u65F6\u7684\u56DE\u5E94\uFF0C\u4E3B\u52A8\u6765\u627E\u4F60\u3002", "\u66FE\u7ECF\u6B20\u4E0B\u7684\u4E00\u53E5\u89E3\u91CA\uFF0C\u5728\u91CD\u9022\u65F6\u6709\u4E86\u673A\u4F1A\u8BF4\u51FA\u3002", "\u65E7\u65E5\u76F8\u8BC6\u7684\u4EBA\u8BF7\u4F60\u5E2E\u4E00\u4E2A\u5C0F\u5FD9\u3002", "\u4E00\u4EFD\u8FDF\u6765\u7684\u5173\u7167\uFF0C\u6539\u53D8\u4E86\u8FD9\u4E2A\u666E\u901A\u7684\u65E9\u6668\u3002", "\u591A\u5E74\u672A\u89C1\u7684\u4EBA\u63D0\u8D77\u4E86\u4F60\u4EEC\u5171\u540C\u7ECF\u5386\u7684\u4E8B\u3002"], "\u5065\u5EB7\u503A": ["\u8EAB\u4F53\u53C8\u63D0\u9192\u4F60\u7559\u610F\u66FE\u7ECF\u5FFD\u7565\u7684\u75B2\u52B3\u3002", "\u65E7\u4E60\u60EF\u7559\u4E0B\u7684\u75D5\u8FF9\u5728\u4E00\u6B21\u68C0\u67E5\u4E2D\u663E\u73B0\u3002", "\u4F60\u60F3\u8D77\u5E74\u8F7B\u65F6\u5982\u4F55\u5BF9\u5F85\u81EA\u5DF1\u7684\u8EAB\u4F53\u3002", "\u4E00\u6BB5\u4F11\u517B\u65F6\u95F4\u8BA9\u751F\u6D3B\u6162\u4E86\u4E0B\u6765\u3002", "\u719F\u6089\u7684\u4E0D\u9002\u8BA9\u4F60\u91CD\u65B0\u8C03\u6574\u65E5\u7A0B\u3002"], "\u8D22\u52A1\u503A": ["\u4E00\u7B14\u65E7\u8D26\u7EC8\u4E8E\u9700\u8981\u8BA4\u771F\u5904\u7406\u3002", "\u8FC7\u53BB\u7684\u8D22\u52A1\u51B3\u5B9A\u5F71\u54CD\u4E86\u4ECA\u5929\u7684\u9884\u7B97\u3002", "\u4E00\u4EFD\u65E7\u51ED\u636E\u4ECE\u62BD\u5C49\u91CC\u88AB\u627E\u4E86\u51FA\u6765\u3002", "\u5F53\u5E74\u7684\u8282\u7701\u5728\u6B64\u65F6\u63D0\u4F9B\u4E86\u4E00\u70B9\u4F59\u5730\u3002", "\u66FE\u7ECF\u627F\u62C5\u7684\u8D39\u7528\u6709\u4E86\u540E\u7EED\u3002"], "\u540D\u8A89": ["\u6709\u4EBA\u4ECE\u522B\u4EBA\u53E3\u4E2D\u542C\u8BF4\u4E86\u4F60\u5F53\u5E74\u7684\u9009\u62E9\u3002", "\u65E7\u4E8B\u88AB\u91CD\u65B0\u63D0\u8D77\uFF0C\u5468\u56F4\u4EBA\u7684\u6001\u5EA6\u6709\u4E86\u53D8\u5316\u3002", "\u4E00\u4F4D\u65E7\u8BC6\u5411\u65C1\u4EBA\u8BB2\u8FF0\u4E86\u4F60\u7684\u505A\u6CD5\u3002", "\u4F60\u53D1\u73B0\u81EA\u5DF1\u66FE\u7559\u4E0B\u7684\u5370\u8C61\u4ECD\u7136\u5B58\u5728\u3002", "\u591A\u5E74\u540E\u7684\u5408\u4F5C\u4ECE\u4E00\u6B21\u65E7\u4E8B\u8C08\u8D77\u3002"], "\u672A\u7ADF\u4E4B\u4E8B": ["\u6401\u7F6E\u591A\u5E74\u7684\u5FF5\u5934\u518D\u6B21\u6D6E\u73B0\u5728\u773C\u524D\u3002", "\u4E00\u4E2A\u719F\u6089\u7684\u573A\u666F\u8BA9\u4F60\u60F3\u8D77\u672A\u5B8C\u6210\u7684\u8BA1\u5212\u3002", "\u65E7\u7B14\u8BB0\u91CC\u5939\u7740\u4E00\u4EF6\u672A\u505A\u5B8C\u7684\u4E8B\u3002", "\u4F60\u7EC8\u4E8E\u6709\u7A7A\u56DE\u5934\u770B\u770B\u90A3\u4E2A\u613F\u671B\u3002", "\u5F53\u5E74\u6CA1\u6709\u8D70\u5B8C\u7684\u8DEF\uFF0C\u4ECD\u5728\u8BB0\u5FC6\u91CC\u5EF6\u4F38\u3002"] };
      echoes["\u4EBA\u60C5\u503A"].push("\u65E7\u90BB\u5C45\u634E\u6765\u4E00\u888B\u81EA\u5BB6\u6652\u7684\u83DC\u5E72\uFF0C\u8BF4\u8D77\u5F53\u5E74\u4F60\u5E2E\u5FD9\u642C\u5E8A\u7684\u4E8B\u3002", "\u4E00\u5F20\u8282\u65E5\u5361\u7247\u5BC4\u5230\u65B0\u5730\u5740\uFF0C\u843D\u6B3E\u662F\u8BB8\u4E45\u672A\u8054\u7CFB\u7684\u540C\u4E8B\u3002", "\u4F60\u66FE\u966A\u4F34\u7684\u4EBA\u5982\u4ECA\u5728\u8F66\u7AD9\u7B49\u4F60\uFF0C\u624B\u91CC\u62FF\u7740\u4E00\u628A\u5907\u7528\u4F1E\u3002", "\u996D\u684C\u4E0A\u6709\u4EBA\u63D0\u8D77\u90A3\u6B21\u501F\u6765\u7684\u5DE5\u5177\uFF0C\u95EE\u4F60\u5982\u4ECA\u662F\u5426\u8FD8\u7528\u5F97\u4E0A\u3002", "\u4E00\u6B21\u5076\u7136\u7684\u95EE\u5019\uFF0C\u8BA9\u4E24\u5BB6\u4EBA\u91CD\u65B0\u7EA6\u5B9A\u89C1\u9762\u3002", "\u5BF9\u65B9\u8BB0\u5F97\u4F60\u5728\u56F0\u96BE\u65F6\u7559\u7684\u90A3\u76CF\u706F\uFF0C\u591C\u91CC\u7279\u5730\u6253\u7535\u8BDD\u62A5\u5E73\u5B89\u3002", "\u591A\u5E74\u4EE5\u524D\u7684\u8BEF\u4F1A\u88AB\u8F7B\u8F7B\u63D0\u8D77\uFF0C\u4E24\u4E2A\u4EBA\u90FD\u505C\u4E0B\u6765\u542C\u5B8C\u4E86\u5BF9\u65B9\u7684\u8BDD\u3002");
      echoes["\u5065\u5EB7\u503A"].push("\u65E7\u978B\u78E8\u504F\u7684\u978B\u5E95\u8BA9\u4F60\u60F3\u8D77\u66FE\u7ECF\u5FCD\u7740\u4E0D\u9002\u8D70\u8FC7\u7684\u8DEF\u3002", "\u590D\u67E5\u5355\u4E0A\u7684\u65E5\u671F\u63D0\u9192\u4F60\uFF0C\u90A3\u4E2A\u88AB\u63A8\u8FDF\u7684\u9884\u7EA6\u7EC8\u4E8E\u5230\u4E86\u3002", "\u6362\u5B63\u65F6\u719F\u6089\u7684\u54B3\u55FD\u53C8\u51FA\u73B0\uFF0C\u4F60\u628A\u7A97\u8FB9\u7684\u7070\u5C18\u4ED4\u7EC6\u64E6\u53BB\u3002", "\u722C\u5761\u65F6\u9700\u8981\u591A\u505C\u4E00\u6B21\uFF0C\u4F60\u60F3\u8D77\u8FD9\u4E9B\u5E74\u5FD9\u5F97\u5F88\u5C11\u8FD0\u52A8\u3002", "\u836F\u76D2\u91CC\u5269\u4E0B\u7684\u8BB0\u5F55\uFF0C\u52FE\u8D77\u4F60\u5BF9\u90A3\u6BB5\u6CBB\u7597\u65E5\u5B50\u7684\u8BB0\u5FC6\u3002", "\u4E00\u6B21\u5B89\u7A33\u7684\u7761\u7720\u8BA9\u4F60\u5BDF\u89C9\uFF0C\u8FC7\u53BB\u7684\u75B2\u60EB\u66FE\u79EF\u7D2F\u4E86\u591A\u4E45\u3002", "\u533B\u751F\u5BF9\u7167\u65E7\u62A5\u544A\u89E3\u91CA\u53D8\u5316\uFF0C\u4F60\u91CD\u65B0\u7FFB\u770B\u81EA\u5DF1\u8BB0\u4E0B\u7684\u75C7\u72B6\u3002");
      echoes["\u8D22\u52A1\u503A"].push("\u94F6\u884C\u5BC4\u6765\u7684\u7ED3\u6E05\u901A\u77E5\uFF0C\u8BA9\u4F60\u60F3\u8D77\u90A3\u5E74\u53CD\u590D\u6838\u7B97\u7684\u6708\u4F9B\u3002", "\u4FEE\u5C4B\u9876\u7684\u62A5\u4EF7\u5355\u6446\u4E0A\u684C\uFF0C\u65E7\u65F6\u6512\u4E0B\u7684\u5907\u7528\u91D1\u6D3E\u4E0A\u4E86\u7528\u573A\u3002", "\u6574\u7406\u7968\u636E\u65F6\uFF0C\u4F60\u627E\u5230\u4E86\u5F53\u5E74\u501F\u6B3E\u65F6\u5199\u4E0B\u7684\u8FD8\u6B3E\u65E5\u671F\u3002", "\u4E00\u7B14\u957F\u671F\u8BA2\u9605\u7EC8\u4E8E\u88AB\u53D1\u73B0\uFF0C\u8D26\u5355\u4E0A\u7684\u5C0F\u989D\u652F\u51FA\u5DF2\u6709\u591A\u5E74\u3002", "\u66FE\u7ECF\u4E70\u4E0B\u7684\u5DE5\u5177\u4ECD\u80FD\u4F7F\u7528\uFF0C\u7701\u53BB\u4E86\u8FD9\u6B21\u4E34\u65F6\u79DF\u501F\u7684\u8D39\u7528\u3002", "\u5BB6\u4EBA\u5546\u91CF\u5927\u989D\u652F\u51FA\u65F6\uFF0C\u4F60\u62FF\u51FA\u4E86\u4EE5\u524D\u8BB0\u8FC7\u7684\u5BB6\u5EAD\u8D26\u672C\u3002", "\u65E7\u5B58\u6298\u4E0A\u7684\u4E00\u7B14\u8F6C\u8D26\uFF0C\u63D0\u9192\u4F60\u8054\u7CFB\u5F53\u65F6\u5E2E\u8FC7\u5FD9\u7684\u4EBA\u3002");
      echoes["\u540D\u8A89"].push("\u65B0\u540C\u4E8B\u9012\u6765\u4E00\u4EFD\u59D4\u6258\uFF0C\u8BF4\u4EE5\u524D\u7684\u5408\u4F5C\u4F19\u4F34\u63A8\u8350\u4E86\u4F60\u3002", "\u4F1A\u8BAE\u4E0A\u6709\u4EBA\u63D0\u8D77\u4F60\u66FE\u7ECF\u575A\u6301\u6838\u67E5\u7684\u90A3\u4EFD\u8BB0\u5F55\u3002", "\u8857\u574A\u8C08\u8D77\u65E7\u4E8B\u65F6\uFF0C\u4ECD\u8BB0\u5F97\u4F60\u5F53\u5E74\u4E3B\u52A8\u627F\u8BA4\u7684\u758F\u6F0F\u3002", "\u4E00\u5C01\u63A8\u8350\u4FE1\u8F97\u8F6C\u9001\u6765\uFF0C\u5199\u4FE1\u4EBA\u8BB0\u5F97\u4F60\u591A\u5E74\u524D\u505A\u8FC7\u7684\u5DE5\u4F5C\u3002", "\u4F60\u8D70\u8FDB\u964C\u751F\u7684\u4F1A\u8BAE\u5BA4\uFF0C\u5374\u6709\u4EBA\u8BA4\u51FA\u4E86\u4F60\u53C2\u4E0E\u8FC7\u7684\u9879\u76EE\u3002", "\u65E7\u56E2\u961F\u7684\u805A\u4F1A\u4E0A\uFF0C\u4E00\u6B21\u88AB\u9057\u5FD8\u7684\u5E2E\u5FD9\u88AB\u91CD\u65B0\u8BB2\u8D77\u3002", "\u6709\u4EBA\u8BF7\u4F60\u89E3\u91CA\u5F53\u5E74\u7684\u51B3\u5B9A\uFF0C\u4F60\u7EC8\u4E8E\u6709\u673A\u4F1A\u8BF4\u6E05\u7F18\u7531\u3002");
      echoes["\u672A\u7ADF\u4E4B\u4E8B"].push("\u642C\u5BB6\u65F6\u7FFB\u51FA\u672A\u5BC4\u51FA\u7684\u62A5\u540D\u8868\uFF0C\u4F60\u53C8\u67E5\u4E86\u67E5\u8BFE\u7A0B\u662F\u5426\u8FD8\u5728\u3002", "\u65E7\u4E50\u8C31\u7684\u6298\u89D2\u4ECD\u505C\u5728\u7EC3\u5230\u4E00\u534A\u7684\u5730\u65B9\uFF0C\u7434\u76D2\u843D\u4E86\u4E00\u5C42\u7070\u3002", "\u8DEF\u8FC7\u90A3\u5EA7\u6865\u65F6\uFF0C\u4F60\u60F3\u8D77\u66FE\u8BA1\u5212\u6CBF\u6CB3\u8D70\u5230\u5B83\u7684\u53E6\u4E00\u7AEF\u3002", "\u670B\u53CB\u5BC4\u6765\u4E00\u5F20\u5C55\u89C8\u95E8\u7968\uFF0C\u753B\u4E0A\u7684\u5730\u65B9\u6B63\u662F\u4F60\u66FE\u60F3\u53BB\u7684\u57CE\u5E02\u3002", "\u62BD\u5C49\u91CC\u7684\u5E03\u6599\u8FD8\u7559\u7740\u88C1\u526A\u8BB0\u53F7\uFF0C\u4F60\u628A\u5B83\u94FA\u5230\u4E86\u684C\u4E0A\u3002", "\u542C\u89C1\u9694\u58C1\u4F20\u6765\u7EC3\u7434\u58F0\uFF0C\u4F60\u60F3\u8D77\u81EA\u5DF1\u66FE\u7A7A\u4E0B\u6765\u7684\u7EC3\u4E60\u65F6\u95F4\u3002", "\u4E00\u4EFD\u65E7\u8349\u7A3F\u5939\u5728\u4E66\u4E2D\uFF0C\u672B\u5C3E\u7559\u7740\u4E00\u53E5\u5C1A\u672A\u5199\u5B8C\u7684\u8BDD\u3002");
      Object.entries(echoes).forEach(([type, lines]) => lines.forEach((text, i) => events.push({ id: "echo_" + type + "_" + i, domain: "echo", echoType: type, ageLo: 0, ageHi: 120, weight: 1, text, effects: { [type === "\u5065\u5EB7\u503A" ? "hl" : type === "\u540D\u8A89" ? "so" : "h"]: i % 2 ? 1 : -2 } })));
      const activitySource = { agency: "\u4E16\u754C\u536B\u751F\u7EC4\u7EC7\uFF08WHO\uFF09", fact: "2022\u5E74\uFF0C\u5168\u740331%\u7684\u6210\u5E74\u4EBA\u672A\u8FBE\u5230\u5EFA\u8BAE\u7684\u8EAB\u4F53\u6D3B\u52A8\u6C34\u5E73\u3002", url: "https://www.who.int/news/item/26-06-2024-nearly-1.8-billion-adults-at-risk-of-disease-from-not-doing-enough-physical-activity" };
      ["love_18", "health_20", "health_21", "love_x22", "health_x14", "health_x20", "health_x33", "echo_\u5065\u5EB7\u503A_8"].forEach((id) => {
        const event = events.find((e) => e.id === id);
        if (event) event.source = { ...activitySource };
      });
      const footnoteGroups = [{ "agency": "\u8054\u5408\u56FD\u6559\u79D1\u6587\u7EC4\u7EC7\uFF08UNESCO\uFF09", "fact": "2024\u5E74\uFF0C\u5168\u7403\u7EA614\u4EBF\u5B66\u751F\u5C31\u8BFB\u4E8E\u4E2D\u5C0F\u5B66\u3002", "url": "https://www.unesco.org/en/articles/more-children-out-school-7th-year-row-273-million", "ids": ["education_0", "education_1", "education_2", "education_3", "education_5", "education_6", "education_7", "education_10", "education_11", "education_14", "education_16", "education_22", "education_23", "childhood_22", "childhood_x23", "childhood_x29", "family_18", "family_x6", "education_x0", "education_x1", "education_x2", "education_x3", "education_x5", "education_x6", "education_x7", "education_x8", "education_x9", "education_x10", "education_x11", "education_x13", "education_x14", "education_x17", "education_x24", "education_x29", "education_x31", "education_x33", "education_x34", "education_x35", "education_x36", "education_x37", "education_x39", "education_x43", "education_x46", "education_x47"] }, { "agency": "\u8054\u5408\u56FD\u6559\u79D1\u6587\u7EC4\u7EC7\uFF08UNESCO\uFF09", "fact": "2024\u5E74\uFF0C\u5168\u7403\u9AD8\u7B49\u6559\u80B2\u5728\u6821\u751F\u7EA62.69\u4EBF\u4EBA\u3002", "url": "https://www.unesco.org/en/articles/number-students-higher-education-more-doubled-20-years-inequalities-remain", "ids": ["education_8", "education_9", "education_12", "education_13", "education_15", "education_18", "education_21", "education_x15", "education_x16", "education_x18", "education_x19", "education_x20", "education_x21", "education_x23", "education_x25", "education_x26", "education_x28", "education_x42", "education_x45", "education_x48", "education_x50", "education_x52", "love_x44"] }, { "agency": "\u56FD\u9645\u52B3\u5DE5\u7EC4\u7EC7\uFF08ILO\uFF09", "fact": "2021\u5E74\uFF0C\u5168\u7403\u7EA6\u670933\u4EBF\u4EBA\u5C31\u4E1A\u3002", "url": "https://ilostat.ilo.org/blog/charting-progress-on-the-global-goals-and-decent-work/", "ids": ["career_0", "career_1", "career_2", "career_3", "career_4", "career_5", "career_7", "career_8", "career_9", "career_10", "career_11", "career_12", "career_13", "career_14", "career_15", "career_17", "career_18", "career_19", "career_20", "career_21", "career_22", "career_23", "career_24", "career_x0", "career_x1", "career_x2", "career_x3", "career_x4", "career_x5", "career_x6", "career_x7", "career_x8", "career_x9", "career_x10", "career_x12", "career_x13", "career_x14", "career_x15", "career_x16", "career_x17", "career_x18", "career_x19", "career_x20", "career_x21", "career_x23", "career_x24", "career_x25", "career_x26", "career_x27", "career_x28", "career_x29", "career_x30", "career_x31", "career_x32", "career_x33", "career_x34", "career_x35", "career_x36", "career_x37", "career_x38", "career_x39", "career_x40", "career_x41", "career_x42", "career_x43", "career_x44", "career_x45", "career_x46", "career_x47", "career_x48", "career_x49", "career_x50", "career_x51", "career_x52", "career_x53", "career_x54", "career_x55", "career_x56", "career_x57", "career_x58", "era_past_1", "era_past_3", "era_past_5", "era_past_7", "era_past_11", "era_past_17", "era_past_19", "era_future_14"] }, { "agency": "\u56FD\u9645\u52B3\u5DE5\u7EC4\u7EC7\uFF08ILO\uFF09", "fact": "2024\u5E74\uFF0C\u5168\u7403\u5931\u4E1A\u7387\u4E3A5%\u3002", "url": "https://www.ilo.org/resource/news/economic-recovery-losing-steam-new-ilo-report-says", "ids": ["career_6", "career_x11", "career_x22", "era_past_15"] }, { "agency": "\u4E16\u754C\u536B\u751F\u7EC4\u7EC7\uFF08WHO\uFF09", "fact": "2021\u5E74\uFF0C\u5168\u7403\u7EA645\u4EBF\u4EBA\u672A\u83B7\u5F97\u57FA\u672C\u536B\u751F\u670D\u52A1\u7684\u5168\u9762\u8986\u76D6\u3002", "url": "https://www.who.int/news/item/18-09-2023-billions-left-behind-on-the-path-to-universal-health-coverage", "ids": ["health_1", "health_7", "health_10", "health_16", "health_19", "health_23", "health_x0", "health_x8", "health_x9", "health_x11", "health_x16", "health_x22", "health_x26", "health_x27", "health_x31", "health_x34", "health_x36", "health_x38", "health_x42", "health_x44", "health_x45", "health_x52", "health_x53", "family_x27", "love_x11", "love_x21", "era_past_14", "era_future_7", "echo_\u5065\u5EB7\u503A_6", "echo_\u5065\u5EB7\u503A_9", "echo_\u5065\u5EB7\u503A_11"] }, { "agency": "\u4E16\u754C\u536B\u751F\u7EC4\u7EC7\uFF08WHO\uFF09", "fact": "2022\u5E74\uFF0C\u5168\u740331%\u7684\u6210\u5E74\u4EBA\u672A\u8FBE\u5230\u5EFA\u8BAE\u7684\u8EAB\u4F53\u6D3B\u52A8\u6C34\u5E73\u3002", "url": "https://www.who.int/news/item/26-06-2024-nearly-1.8-billion-adults-at-risk-of-disease-from-not-doing-enough-physical-activity", "ids": ["health_4", "health_15", "health_x25", "health_x37", "health_x47", "health_x50", "family_x21", "love_x26", "society_x36"] }, { "agency": "\u4E16\u754C\u536B\u751F\u7EC4\u7EC7\uFF08WHO\uFF09", "fact": "\u4E16\u754C\u536B\u751F\u7EC4\u7EC72022\u5E74\u62A5\u544A\u4F30\u8BA1\uFF0C\u5168\u7403\u7EA635\u4EBF\u4EBA\u60A3\u6709\u53E3\u8154\u75BE\u75C5\u3002", "url": "https://www.who.int/news/item/18-11-2022-who-highlights-oral-health-neglect-affecting-nearly-half-of-the-world-s-population/", "ids": ["health_3", "health_x3"] }, { "agency": "\u4E16\u754C\u536B\u751F\u7EC4\u7EC7\uFF08WHO\uFF09", "fact": "2019\u5E74\uFF0C\u5168\u7403\u7EA69.7\u4EBF\u4EBA\u60A3\u6709\u7CBE\u795E\u969C\u788D\u3002", "url": "https://www.who.int/campaigns/world-mental-health-day/2022", "ids": ["health_8", "health_x29"] }, { "agency": "\u56FD\u9645\u7535\u4FE1\u8054\u76DF\uFF08ITU\uFF09", "fact": "2024\u5E74\uFF0C\u5168\u7403\u7EA655\u4EBF\u4EBA\u4F7F\u7528\u4E92\u8054\u7F51\u3002", "url": "https://www.itu.int/en/ITU-D/Regional-Presence/AsiaPacific/Documents/Events/2025/4th%20Industry%20Informal%20WG%20and%202nd%20Academia%20Informal%20WG%20Meeting/13%20June%202025%20-%20%204th%20Industry%20Informal%20Working%20Group%20Meeting%20.pdf", "ids": ["family_7", "family_x53", "love_x20", "era_future_2"] }, { "agency": "\u4E16\u754C\u536B\u751F\u7EC4\u7EC7\uFF08WHO\uFF09", "fact": "\u4E16\u754C\u536B\u751F\u7EC4\u7EC72023\u5E74\u62A5\u544A\u6307\u51FA\uFF0C\u5168\u7403\u6BCF\u5E74\u7EA6\u6709119\u4E07\u4EBA\u6B7B\u4E8E\u9053\u8DEF\u4EA4\u901A\u4E8B\u6545\u3002", "url": "https://www.who.int/publications-detail-redirect/9789240086517", "ids": ["society_3", "society_17", "society_x4"] }, { "agency": "\u8054\u5408\u56FD\u6559\u79D1\u6587\u7EC4\u7EC7\uFF08UNESCO\uFF09", "fact": "2025\u5E74\uFF0C\u5168\u7403\u7EA67.39\u4EBF\u540D15\u5C81\u53CA\u4EE5\u4E0A\u7684\u4EBA\u7F3A\u4E4F\u57FA\u672C\u8BFB\u5199\u80FD\u529B\u3002", "url": "https://www.unesco.org/en/literacy", "ids": ["era_past_8"] }];
      footnoteGroups.forEach((group) => group.ids.forEach((id) => {
        const event = events.find((e) => e.id === id);
        if (!event) throw new Error("Unknown footnote event: " + id);
        event.source = { agency: group.agency, fact: group.fact, url: group.url };
      }));
      events.push(...[{ "id": "hobby_music_0", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u7EC3\u4E60\u4E00\u9996\u65CB\u5F8B\u65F6\uFF0C\u4F60\u7EC8\u4E8E\u8FDE\u8D2F\u5730\u5F39\u5B8C\u4E86\u6700\u96BE\u7684\u4E00\u6BB5\u3002", "effects": {}, "cond": { "hobby": "music", "hobbyLevel": 2 } }, { "id": "hobby_music_1", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u670B\u53CB\u9080\u8BF7\u4F60\u5728\u5C0F\u805A\u4F1A\u4E0A\u6F14\u594F\uFF0C\u4F60\u5E26\u4E0A\u4E86\u4E50\u5668\u3002", "effects": {}, "cond": { "hobby": "music", "hobbyLevel": 2 } }, { "id": "hobby_painting_0", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u4F60\u8BD5\u7740\u753B\u7A97\u5916\u7684\u5149\uFF0C\u53D1\u73B0\u989C\u8272\u968F\u5929\u6C14\u6084\u6084\u53D8\u5316\u3002", "effects": {}, "cond": { "hobby": "painting", "hobbyLevel": 2 } }, { "id": "hobby_painting_1", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u4F60\u628A\u4E00\u5E45\u753B\u9001\u7ED9\u90BB\u5C45\uFF0C\u5BF9\u65B9\u628A\u5B83\u6302\u5728\u95E8\u8FB9\u3002", "effects": {}, "cond": { "hobby": "painting", "hobbyLevel": 2 } }, { "id": "hobby_sports_0", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u4F60\u548C\u4F19\u4F34\u7EC3\u4E60\u914D\u5408\uFF0C\u7EC8\u4E8E\u5B8C\u6210\u4E86\u4E00\u6B21\u6F02\u4EAE\u7684\u4F20\u7403\u3002", "effects": {}, "cond": { "hobby": "sports", "hobbyLevel": 2 } }, { "id": "hobby_sports_1", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u4E00\u6B21\u957F\u65F6\u95F4\u7684\u8BAD\u7EC3\u7ED3\u675F\u540E\uFF0C\u4F60\u53D1\u73B0\u81EA\u5DF1\u7684\u8010\u529B\u8FDB\u6B65\u4E86\u3002", "effects": {}, "cond": { "hobby": "sports", "hobbyLevel": 2 } }, { "id": "hobby_gardening_0", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u4F60\u7167\u6599\u7684\u5E7C\u82D7\u957F\u51FA\u4E86\u7B2C\u4E00\u7247\u65B0\u53F6\u3002", "effects": {}, "cond": { "hobby": "gardening", "hobbyLevel": 2 } }, { "id": "hobby_gardening_1", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u4F60\u548C\u90BB\u5C45\u4EA4\u6362\u79CD\u5B50\uFF0C\u7EA6\u597D\u6765\u5E74\u6BD4\u8F83\u6536\u6210\u3002", "effects": {}, "cond": { "hobby": "gardening", "hobbyLevel": 2 } }, { "id": "hobby_fishing_0", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u6E05\u6668\u7684\u6C34\u9762\u5F88\u5E73\u9759\uFF0C\u4F60\u8010\u5FC3\u7B49\u5230\u9C7C\u6F02\u8F7B\u8F7B\u4E00\u52A8\u3002", "effects": {}, "cond": { "hobby": "fishing", "hobbyLevel": 2 } }, { "id": "hobby_fishing_1", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u4E00\u4F4D\u9493\u53CB\u6559\u4F60\u8FA8\u8BA4\u6C34\u6D41\uFF0C\u4F60\u8BB0\u4F4F\u4E86\u90A3\u4E2A\u4F4D\u7F6E\u3002", "effects": {}, "cond": { "hobby": "fishing", "hobbyLevel": 2 } }, { "id": "hobby_reading_0", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u4F60\u8BFB\u5230\u4E00\u6BB5\u8BDD\uFF0C\u5FCD\u4E0D\u4F4F\u5728\u4E66\u9875\u65C1\u5199\u4E0B\u81EA\u5DF1\u7684\u60F3\u6CD5\u3002", "effects": {}, "cond": { "hobby": "reading", "hobbyLevel": 2 } }, { "id": "hobby_reading_1", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u4F60\u548C\u670B\u53CB\u8BFB\u5B8C\u540C\u4E00\u672C\u4E66\uFF0C\u8C08\u5230\u4E86\u5404\u81EA\u4E0D\u540C\u7684\u7406\u89E3\u3002", "effects": {}, "cond": { "hobby": "reading", "hobbyLevel": 2 } }, { "id": "hobby_cooking_0", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u4F60\u8C03\u6574\u4E86\u8BB8\u591A\u6B21\u706B\u5019\uFF0C\u7EC8\u4E8E\u505A\u51FA\u6EE1\u610F\u7684\u4E00\u9505\u6C64\u3002", "effects": {}, "cond": { "hobby": "cooking", "hobbyLevel": 2 } }, { "id": "hobby_cooking_1", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u4F60\u628A\u65B0\u5B66\u7684\u83DC\u7AEF\u4E0A\u684C\uFF0C\u5BB6\u4EBA\u8BF7\u4F60\u628A\u505A\u6CD5\u8BB0\u4E0B\u6765\u3002", "effects": {}, "cond": { "hobby": "cooking", "hobbyLevel": 2 } }, { "id": "hobby_craft_0", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u4F60\u4FEE\u6574\u4E00\u4EF6\u624B\u5DE5\u4F5C\u54C1\u7684\u8FB9\u7F18\uFF0C\u6478\u5230\u4E86\u5E73\u6ED1\u7684\u5F27\u5EA6\u3002", "effects": {}, "cond": { "hobby": "craft", "hobbyLevel": 2 } }, { "id": "hobby_craft_1", "domain": "society", "ageLo": 6, "ageHi": 120, "weight": 1, "text": "\u4F60\u628A\u505A\u597D\u7684\u5C0F\u7269\u4EF6\u9001\u4EBA\uFF0C\u5BF9\u65B9\u95EE\u8D77\u5B83\u662F\u600E\u6837\u505A\u7684\u3002", "effects": {}, "cond": { "hobby": "craft", "hobbyLevel": 2 } }]);
      if (typeof module !== "undefined" && module.exports) module.exports = events;
      else root.L2_EVENTS = events;
    })(typeof window !== "undefined" ? window : globalThis);
  }
});

// ../home/hatch/workspace/life2-v9/js/data-hum.js
var require_data_hum = __commonJS({
  "../home/hatch/workspace/life2-v9/js/data-hum.js"(exports, module) {
    (function(root) {
      "use strict";
      const data = [
        {
          "id": "hum_01",
          "tag": "family",
          "zh": "\u6BCD\u4EB2\u8BF7\u4F60\u9690\u7792\u5979\u7684\u75C5\u60C5\uFF0C\u7236\u4EB2\u5374\u8FFD\u95EE\u68C0\u67E5\u7ED3\u679C\u3002",
          "en": "Your mother asks you to hide her diagnosis, while your father asks about the results.",
          "choices": [
            {
              "zh": "\u9075\u5B88\u6BCD\u4EB2\u7684\u8BF7\u6C42\uFF0C\u8BA9\u7236\u4EB2\u6682\u65F6\u8499\u5728\u9F13\u91CC",
              "en": "Respect her request, leaving your father unaware for now.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u544A\u8BC9\u7236\u4EB2\u5B9E\u60C5\uFF0C\u8FDD\u80CC\u6BCD\u4EB2\u7684\u4FE1\u4EFB",
              "en": "Tell your father, breaking your mother's confidence.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_02",
          "tag": "family",
          "zh": "\u5144\u5F1F\u501F\u94B1\u7167\u987E\u5B69\u5B50\uFF0C\u5374\u5E0C\u671B\u4F60\u4E0D\u8981\u544A\u8BC9\u5BB6\u4EBA\u7528\u9014\u3002",
          "en": "Your sibling borrows money for childcare but asks you to hide its purpose from the family.",
          "choices": [
            {
              "zh": "\u4FDD\u5B88\u79D8\u5BC6\uFF0C\u627F\u62C5\u5BB6\u4EBA\u7684\u8BEF\u89E3",
              "en": "Keep the secret and accept the family's suspicion.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u8BF4\u660E\u7528\u9014\uFF0C\u635F\u5BB3\u5144\u5F1F\u7684\u4FE1\u4EFB",
              "en": "Explain the purpose and damage your sibling's trust.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_03",
          "tag": "family",
          "zh": "\u5BB6\u4EBA\u95EE\u4F60\u662F\u5426\u559C\u6B22\u4ED6\u4EEC\u8F9B\u82E6\u51C6\u5907\u7684\u793C\u7269\uFF0C\u4F60\u5176\u5B9E\u7528\u4E0D\u4E0A\u3002",
          "en": "Your family asks if you like their carefully chosen gift, which you cannot use.",
          "choices": [
            {
              "zh": "\u8BF4\u51FA\u5B9E\u60C5\uFF0C\u5192\u9669\u4F24\u4ED6\u4EEC\u7684\u5FC3",
              "en": "Tell the truth and risk hurting them.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u8868\u793A\u559C\u6B22\uFF0C\u7559\u4E0B\u4E00\u4E2A\u5C0F\u5C0F\u7684\u8C0E\u8A00",
              "en": "Say you like it and carry a small lie.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_04",
          "tag": "family",
          "zh": "\u7236\u4EB2\u60F3\u72EC\u81EA\u5904\u7406\u4E00\u4EF6\u56F0\u96BE\u7684\u4E8B\uFF0C\u5374\u660E\u663E\u9700\u8981\u5E2E\u52A9\u3002",
          "en": "Your father wants to handle a difficult task alone but clearly needs help.",
          "choices": [
            {
              "zh": "\u5C0A\u91CD\u4ED6\u7684\u51B3\u5B9A\uFF0C\u5FCD\u53D7\u81EA\u5DF1\u7684\u62C5\u5FE7",
              "en": "Respect his decision and live with the worry.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u4ECB\u5165\u5E2E\u5FD9\uFF0C\u5192\u72AF\u4ED6\u7684\u81EA\u5C0A",
              "en": "Step in and risk offending his pride.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_05",
          "tag": "family",
          "zh": "\u5BB6\u4EBA\u5E0C\u671B\u4F60\u53C2\u52A0\u56E2\u805A\uFF0C\u800C\u4F60\u7B54\u5E94\u966A\u670B\u53CB\u5EA6\u8FC7\u96BE\u5173\u3002",
          "en": "Your family wants you at a reunion, but you promised to support a friend in crisis.",
          "choices": [
            {
              "zh": "\u53C2\u52A0\u56E2\u805A\uFF0C\u8BA9\u670B\u53CB\u5931\u671B",
              "en": "Attend the reunion and disappoint your friend.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u966A\u4F34\u670B\u53CB\uFF0C\u9519\u8FC7\u5BB6\u4EBA\u7684\u56E2\u805A",
              "en": "Stay with your friend and miss the reunion.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_06",
          "tag": "work",
          "zh": "\u540C\u4E8B\u7684\u9519\u8BEF\u5F71\u54CD\u4E86\u9879\u76EE\uFF0C\u4ED6\u4EEC\u6C42\u4F60\u5148\u522B\u544A\u8BC9\u4E3B\u7BA1\u3002",
          "en": "A colleague's mistake affects a project, and they ask you not to tell the manager yet.",
          "choices": [
            {
              "zh": "\u7ED9\u540C\u4E8B\u65F6\u95F4\u8865\u6551\uFF0C\u627F\u62C5\u9879\u76EE\u98CE\u9669",
              "en": "Give them time to fix it and risk the project.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u5411\u4E3B\u7BA1\u8BF4\u660E\uFF0C\u4F24\u5BB3\u540C\u4E8B\u7684\u4FE1\u4EFB",
              "en": "Tell the manager and damage your colleague's trust.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_07",
          "tag": "work",
          "zh": "\u56E2\u961F\u80FD\u62FF\u5230\u5956\u91D1\uFF0C\u4F46\u524D\u63D0\u662F\u628A\u672A\u7ECF\u9A8C\u8BC1\u7684\u6210\u679C\u5199\u8FDB\u62A5\u544A\u3002",
          "en": "Your team can earn a bonus if you include an unverified result in a report.",
          "choices": [
            {
              "zh": "\u62D2\u7EDD\u5199\u5165\uFF0C\u8BA9\u56E2\u961F\u5931\u53BB\u5956\u91D1",
              "en": "Refuse and cost the team its bonus.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u5199\u5165\u7ED3\u679C\uFF0C\u627F\u62C5\u8BEF\u5BFC\u4ED6\u4EBA\u7684\u8D23\u4EFB",
              "en": "Include it and accept responsibility for misleading others.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_08",
          "tag": "work",
          "zh": "\u4F60\u53D1\u73B0\u4E00\u4F4D\u540C\u4E8B\u9700\u8981\u8FD9\u4EFD\u5DE5\u4F5C\uFF0C\u5374\u4E0D\u9002\u5408\u8D1F\u8D23\u5B89\u5168\u68C0\u67E5\u3002",
          "en": "You discover a colleague needs this job but is unsuited to safety checks.",
          "choices": [
            {
              "zh": "\u63D0\u51FA\u8C03\u5C97\uFF0C\u53EF\u80FD\u5F71\u54CD\u4ED6\u4EEC\u7684\u6536\u5165",
              "en": "Request reassignment, potentially affecting their income.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u7EE7\u7EED\u5408\u4F5C\uFF0C\u627F\u62C5\u68C0\u67E5\u51FA\u9519\u7684\u98CE\u9669",
              "en": "Continue together and risk a faulty inspection.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_09",
          "tag": "work",
          "zh": "\u5BA2\u6237\u63D0\u51FA\u5408\u6CD5\u4F46\u4F1A\u589E\u52A0\u57FA\u5C42\u5458\u5DE5\u8D1F\u62C5\u7684\u7D27\u6025\u8981\u6C42\u3002",
          "en": "A client makes a legal urgent request that will burden frontline workers.",
          "choices": [
            {
              "zh": "\u63A5\u4E0B\u8981\u6C42\uFF0C\u589E\u52A0\u540C\u4E8B\u7684\u8D1F\u62C5",
              "en": "Accept and increase your coworkers' burden.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u62D2\u7EDD\u8981\u6C42\uFF0C\u5192\u9669\u5931\u53BB\u5BA2\u6237",
              "en": "Refuse and risk losing the client.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_10",
          "tag": "work",
          "zh": "\u4F60\u6709\u673A\u4F1A\u5F97\u5230\u664B\u5347\uFF0C\u4F46\u9700\u63A5\u66FF\u4E00\u4F4D\u5373\u5C06\u9000\u4F11\u7684\u540C\u4E8B\u3002",
          "en": "You have a chance at promotion, but it would displace a colleague nearing retirement.",
          "choices": [
            {
              "zh": "\u63A5\u53D7\u664B\u5347\uFF0C\u8BA9\u540C\u4E8B\u63D0\u524D\u79BB\u5C97",
              "en": "Accept and leave your colleague displaced.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u653E\u5F03\u673A\u4F1A\uFF0C\u5EF6\u8FDF\u81EA\u5DF1\u7684\u804C\u4E1A\u53D1\u5C55",
              "en": "Decline and delay your own career.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_11",
          "tag": "stranger",
          "zh": "\u96E8\u591C\uFF0C\u4E00\u4F4D\u964C\u751F\u4EBA\u8BF7\u6C42\u642D\u8F66\uFF0C\u800C\u4F60\u5DF2\u7B54\u5E94\u51C6\u65F6\u63A5\u4EBA\u3002",
          "en": "On a rainy night, a stranger asks for a ride, but you promised to pick someone up on time.",
          "choices": [
            {
              "zh": "\u9001\u964C\u751F\u4EBA\u4E00\u7A0B\uFF0C\u8BA9\u7B49\u4F60\u7684\u4EBA\u8FDF\u5230",
              "en": "Give the stranger a ride and make the other person wait.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u6309\u7EA6\u63A5\u4EBA\uFF0C\u7559\u4E0B\u964C\u751F\u4EBA\u6DCB\u96E8",
              "en": "Keep your appointment and leave the stranger in the rain.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_12",
          "tag": "stranger",
          "zh": "\u6392\u961F\u65F6\u6709\u4EBA\u8BF4\u81EA\u5DF1\u6709\u6025\u4E8B\uFF0C\u5E0C\u671B\u63D2\u5230\u4F60\u524D\u9762\u3002",
          "en": "Someone in a queue says they have an emergency and asks to go ahead of you.",
          "choices": [
            {
              "zh": "\u8BA9\u51FA\u4F4D\u7F6E\uFF0C\u63A8\u8FDF\u81EA\u5DF1\u7684\u5B89\u6392",
              "en": "Let them ahead and delay your plans.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u5B88\u4F4F\u4F4D\u7F6E\uFF0C\u53EF\u80FD\u803D\u8BEF\u4ED6\u4EEC\u7684\u6025\u4E8B",
              "en": "Keep your place and possibly delay their emergency.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_13",
          "tag": "stranger",
          "zh": "\u4F60\u6361\u5230\u4E00\u53EA\u94B1\u5305\uFF0C\u91CC\u9762\u6709\u8054\u7CFB\u4FE1\u606F\u548C\u4E00\u7B14\u6025\u9700\u7684\u94B1\u3002",
          "en": "You find a wallet with contact details and money you urgently need.",
          "choices": [
            {
              "zh": "\u5F52\u8FD8\u94B1\u5305\uFF0C\u7EE7\u7EED\u9762\u5BF9\u81EA\u5DF1\u7684\u56F0\u96BE",
              "en": "Return it and continue facing your own hardship.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u7559\u4E0B\u90E8\u5206\u94B1\uFF0C\u4E8F\u6B20\u5931\u4E3B",
              "en": "Keep some money and leave its owner short.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_14",
          "tag": "stranger",
          "zh": "\u964C\u751F\u4EBA\u8BF7\u4F60\u4F5C\u8BC1\uFF0C\u4F60\u53EA\u770B\u5230\u4E86\u4E89\u6267\u7684\u6700\u540E\u4E00\u90E8\u5206\u3002",
          "en": "A stranger asks you to testify, but you saw only the end of an argument.",
          "choices": [
            {
              "zh": "\u8BF4\u51FA\u6709\u9650\u7684\u6240\u89C1\uFF0C\u53EF\u80FD\u5E2E\u4E0D\u4E0A\u5FD9",
              "en": "Share your limited view, which may not help.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u62D2\u7EDD\u4F5C\u8BC1\uFF0C\u5931\u53BB\u63D0\u4F9B\u7EBF\u7D22\u7684\u673A\u4F1A",
              "en": "Decline to testify and lose a chance to offer a clue.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_15",
          "tag": "stranger",
          "zh": "\u90BB\u5C45\u52DF\u96C6\u5584\u6B3E\u5E2E\u52A9\u964C\u751F\u4EBA\uFF0C\u800C\u4F60\u7684\u9884\u7B97\u53EA\u80FD\u652F\u6301\u4E00\u4E2A\u719F\u6089\u7684\u4EBA\u3002",
          "en": "Neighbors collect donations for a stranger, but your budget can support only one person you know.",
          "choices": [
            {
              "zh": "\u6350\u7ED9\u964C\u751F\u4EBA\uFF0C\u51CF\u5C11\u5BF9\u719F\u4EBA\u7684\u5E2E\u52A9",
              "en": "Donate to the stranger and give less to someone you know.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u5E2E\u52A9\u719F\u4EBA\uFF0C\u9519\u8FC7\u8FD9\u6B21\u52DF\u6350",
              "en": "Help someone you know and miss this appeal.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_16",
          "tag": "money",
          "zh": "\u670B\u53CB\u8FDF\u8FDF\u672A\u8FD8\u501F\u6B3E\uFF0C\u4F60\u81EA\u5DF1\u4E5F\u8981\u652F\u4ED8\u4E00\u7B14\u8D26\u5355\u3002",
          "en": "A friend has not repaid a loan, and you have a bill due yourself.",
          "choices": [
            {
              "zh": "\u50AC\u4FC3\u8FD8\u6B3E\uFF0C\u7ED9\u670B\u53CB\u589E\u52A0\u538B\u529B",
              "en": "Ask for repayment and add to your friend's pressure.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u518D\u7B49\u4E00\u7B49\uFF0C\u627F\u62C5\u81EA\u5DF1\u7684\u8D26\u5355\u538B\u529B",
              "en": "Wait longer and bear the pressure of your own bill.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_17",
          "tag": "money",
          "zh": "\u4F60\u627F\u8BFA\u4F4E\u4EF7\u5356\u51FA\u65E7\u7269\uFF0C\u4E4B\u540E\u53E6\u4E00\u4F4D\u4E70\u5BB6\u63D0\u51FA\u66F4\u9AD8\u4EF7\u683C\u3002",
          "en": "You promised to sell an item cheaply, then another buyer offers more.",
          "choices": [
            {
              "zh": "\u9075\u5B88\u539F\u4EF7\uFF0C\u653E\u5F03\u989D\u5916\u6536\u5165",
              "en": "Honor the price and give up extra income.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u63A5\u53D7\u9AD8\u4EF7\uFF0C\u5931\u4FE1\u4E8E\u7B2C\u4E00\u4F4D\u4E70\u5BB6",
              "en": "Accept the higher offer and break your promise.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_18",
          "tag": "money",
          "zh": "\u5171\u540C\u65C5\u884C\u8D85\u51FA\u9884\u7B97\uFF0C\u670B\u53CB\u5E0C\u671B\u5747\u644A\u4F60\u6CA1\u6709\u53C2\u52A0\u7684\u6D3B\u52A8\u8D39\u7528\u3002",
          "en": "A shared trip exceeds budget, and friends want to split the cost of an activity you skipped.",
          "choices": [
            {
              "zh": "\u5747\u644A\u8D39\u7528\uFF0C\u538B\u7F29\u81EA\u5DF1\u7684\u9884\u7B97",
              "en": "Split the cost and strain your budget.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u53EA\u4ED8\u81EA\u5DF1\u7684\u90E8\u5206\uFF0C\u8BA9\u670B\u53CB\u627F\u62C5\u66F4\u591A",
              "en": "Pay only your share and leave friends paying more.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_19",
          "tag": "money",
          "zh": "\u5BB6\u4EBA\u5E0C\u671B\u4F60\u52A8\u7528\u50A8\u84C4\u652F\u6301\u4ED6\u4EEC\u7684\u8BA1\u5212\uFF0C\u800C\u4F60\u6B63\u4E3A\u81EA\u5DF1\u7684\u672A\u6765\u5B58\u94B1\u3002",
          "en": "Family asks you to use your savings for their plan while you are saving for your future.",
          "choices": [
            {
              "zh": "\u62FF\u51FA\u50A8\u84C4\uFF0C\u63A8\u8FDF\u81EA\u5DF1\u7684\u8BA1\u5212",
              "en": "Contribute savings and postpone your plans.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u4FDD\u7559\u50A8\u84C4\uFF0C\u8BA9\u5BB6\u4EBA\u7F29\u51CF\u8BA1\u5212",
              "en": "Keep your savings and force your family to scale back.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_20",
          "tag": "money",
          "zh": "\u4F60\u7B54\u5E94\u514D\u8D39\u5E2E\u5FD9\uFF0C\u5982\u4ECA\u53D1\u73B0\u5DE5\u4F5C\u91CF\u8FDC\u8D85\u9884\u671F\u3002",
          "en": "You agreed to help for free, then discover the work is much larger than expected.",
          "choices": [
            {
              "zh": "\u5C65\u884C\u627F\u8BFA\uFF0C\u727A\u7272\u4F11\u606F\u65F6\u95F4",
              "en": "Keep your promise and give up your rest.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u91CD\u65B0\u5546\u91CF\u62A5\u916C\uFF0C\u8BA9\u5BF9\u65B9\u63AA\u624B\u4E0D\u53CA",
              "en": "Renegotiate payment and surprise the other person.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_21",
          "tag": "privacy",
          "zh": "\u670B\u53CB\u5411\u4F60\u900F\u9732\u79D8\u5BC6\uFF0C\u800C\u53E6\u4E00\u4F4D\u670B\u53CB\u6B63\u56E0\u4E0D\u77E5\u60C5\u800C\u8BEF\u89E3\u4ED6\u4EEC\u3002",
          "en": "A friend shares a secret while another misunderstands them for lack of context.",
          "choices": [
            {
              "zh": "\u4FDD\u5B88\u79D8\u5BC6\uFF0C\u8BA9\u8BEF\u89E3\u7EE7\u7EED",
              "en": "Keep the secret and let the misunderstanding continue.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u89E3\u91CA\u7F18\u7531\uFF0C\u6CC4\u9732\u670B\u53CB\u7684\u9690\u79C1",
              "en": "Explain and reveal your friend's private information.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_22",
          "tag": "privacy",
          "zh": "\u4F60\u53D1\u73B0\u4F34\u4FA3\u5199\u4E0B\u70E6\u607C\u7684\u7EB8\u6761\uFF0C\u5185\u5BB9\u53EF\u80FD\u4E0E\u4F60\u6709\u5173\u3002",
          "en": "You find a note about your partner's worries that may concern you.",
          "choices": [
            {
              "zh": "\u4E0D\u8BFB\u7EB8\u6761\uFF0C\u7EE7\u7EED\u9762\u5BF9\u4E0D\u786E\u5B9A",
              "en": "Leave it unread and live with uncertainty.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u8BFB\u5B8C\u7EB8\u6761\uFF0C\u4FB5\u72AF\u4F34\u4FA3\u7684\u9690\u79C1",
              "en": "Read it and invade your partner's privacy.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_23",
          "tag": "privacy",
          "zh": "\u793E\u533A\u60F3\u516C\u5F00\u6C42\u52A9\u8005\u540D\u5355\u4EE5\u6838\u5BF9\u6350\u6B3E\uFF0C\u4F46\u6C42\u52A9\u8005\u5E0C\u671B\u533F\u540D\u3002",
          "en": "A community wants to publish aid recipients to verify donations, but recipients want anonymity.",
          "choices": [
            {
              "zh": "\u4FDD\u62A4\u533F\u540D\uFF0C\u964D\u4F4E\u6350\u6B3E\u7684\u53EF\u6838\u67E5\u6027",
              "en": "Protect anonymity and make donations harder to verify.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u516C\u5F00\u540D\u5355\uFF0C\u66B4\u9732\u6C42\u52A9\u8005\u7684\u5904\u5883",
              "en": "Publish the list and expose recipients' circumstances.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_24",
          "tag": "privacy",
          "zh": "\u4F60\u77E5\u9053\u6D41\u8A00\u4E2D\u7684\u4E8B\u5B9E\uFF0C\u5374\u53EA\u80FD\u901A\u8FC7\u900F\u9732\u522B\u4EBA\u7684\u79C1\u4E8B\u6765\u6F84\u6E05\u3002",
          "en": "You know the truth behind a rumor, but clearing it up would expose someone else's private life.",
          "choices": [
            {
              "zh": "\u4FDD\u6301\u6C89\u9ED8\uFF0C\u5BB9\u8BB8\u6D41\u8A00\u4F20\u64AD",
              "en": "Stay silent and allow the rumor to spread.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u6F84\u6E05\u6D41\u8A00\uFF0C\u66B4\u9732\u522B\u4EBA\u7684\u79C1\u4E8B",
              "en": "Correct the rumor and expose someone else's private life.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_25",
          "tag": "privacy",
          "zh": "\u4EB2\u4EBA\u95EE\u4F60\u53E6\u4E00\u4F4D\u5BB6\u4EBA\u7684\u4F4F\u5740\uFF0C\u5BF9\u65B9\u66FE\u8981\u6C42\u4E0D\u8981\u900F\u9732\u3002",
          "en": "A relative asks for another family member's address, which that person asked you to keep private.",
          "choices": [
            {
              "zh": "\u62D2\u7EDD\u900F\u9732\uFF0C\u8BA9\u4EB2\u4EBA\u5931\u671B",
              "en": "Refuse to disclose it and disappoint your relative.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u7ED9\u51FA\u5730\u5740\uFF0C\u8FDD\u80CC\u5BF9\u65B9\u7684\u8BF7\u6C42",
              "en": "Give the address and break the other person's trust.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_26",
          "tag": "collective",
          "zh": "\u793E\u533A\u53EA\u80FD\u4FEE\u7F2E\u4E00\u5904\u8BBE\u65BD\uFF1A\u513F\u7AE5\u6E38\u4E50\u573A\u6216\u8001\u4EBA\u5E38\u7528\u7684\u6B65\u9053\u3002",
          "en": "The community can repair only one facility: a playground or a path used by older residents.",
          "choices": [
            {
              "zh": "\u652F\u6301\u6E38\u4E50\u573A\uFF0C\u8BA9\u6B65\u9053\u7EE7\u7EED\u7834\u635F",
              "en": "Support the playground and leave the path damaged.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u652F\u6301\u6B65\u9053\uFF0C\u8BA9\u5B69\u5B50\u7EE7\u7EED\u7B49\u5F85",
              "en": "Support the path and leave children waiting.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_27",
          "tag": "collective",
          "zh": "\u56E2\u961F\u6295\u7968\u51B3\u5B9A\u52A0\u73ED\u5B8C\u6210\u516C\u5171\u9879\u76EE\uFF0C\u800C\u4F60\u9700\u8981\u7167\u987E\u5BB6\u4EBA\u3002",
          "en": "Your team votes to work late on a public project, but your family needs care.",
          "choices": [
            {
              "zh": "\u7559\u4E0B\u52A0\u73ED\uFF0C\u51CF\u5C11\u7167\u987E\u5BB6\u4EBA\u7684\u65F6\u95F4",
              "en": "Stay late and spend less time caring for family.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u6309\u65F6\u79BB\u5F00\uFF0C\u589E\u52A0\u56E2\u961F\u8D1F\u62C5",
              "en": "Leave on time and increase the team's burden.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_28",
          "tag": "collective",
          "zh": "\u90BB\u91CC\u5E0C\u671B\u4E3E\u529E\u70ED\u95F9\u7684\u8282\u65E5\u6D3B\u52A8\uFF0C\u4E00\u4F4D\u591C\u73ED\u5C45\u6C11\u9700\u8981\u767D\u5929\u4F11\u606F\u3002",
          "en": "Neighbors want a lively daytime celebration, while a night worker needs sleep.",
          "choices": [
            {
              "zh": "\u652F\u6301\u6D3B\u52A8\uFF0C\u6253\u6270\u5C45\u6C11\u4F11\u606F",
              "en": "Support the event and disturb the resident's rest.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u652F\u6301\u5B89\u9759\uFF0C\u9650\u5236\u90BB\u91CC\u7684\u5E86\u795D",
              "en": "Support quiet and limit the neighborhood celebration.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_29",
          "tag": "collective",
          "zh": "\u5B66\u6821\u53EA\u6709\u4E00\u4E2A\u540D\u989D\u53C2\u52A0\u6BD4\u8D5B\uFF0C\u4E00\u4EBA\u51C6\u5907\u5145\u5206\uFF0C\u53E6\u4E00\u4EBA\u4ECE\u672A\u6709\u8FC7\u673A\u4F1A\u3002",
          "en": "A school has one competition place: one student is prepared, another has never had a chance.",
          "choices": [
            {
              "zh": "\u63A8\u8350\u51C6\u5907\u5145\u5206\u7684\u4EBA\uFF0C\u8BA9\u65B0\u4EBA\u7EE7\u7EED\u7B49\u5F85",
              "en": "Recommend the prepared student and leave the newcomer waiting.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u63A8\u8350\u65B0\u4EBA\uFF0C\u8BA9\u51C6\u5907\u5145\u5206\u7684\u4EBA\u5931\u671B",
              "en": "Recommend the newcomer and disappoint the prepared student.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        },
        {
          "id": "hum_30",
          "tag": "collective",
          "zh": "\u6751\u91CC\u8981\u8282\u7EA6\u7528\u6C34\uFF0C\u5171\u7528\u82B1\u56ED\u548C\u4E2A\u4EBA\u83DC\u5730\u90FD\u9762\u4E34\u51CF\u6C34\u3002",
          "en": "A village must save water, cutting supplies to a shared garden or private vegetable plots.",
          "choices": [
            {
              "zh": "\u4F18\u5148\u5171\u7528\u82B1\u56ED\uFF0C\u51CF\u5C11\u4E2A\u4EBA\u6536\u6210",
              "en": "Prioritize the shared garden and reduce private harvests.",
              "effects": {
                "h": 1,
                "so": -1
              }
            },
            {
              "zh": "\u4F18\u5148\u4E2A\u4EBA\u83DC\u5730\uFF0C\u8BA9\u5171\u7528\u82B1\u56ED\u67AF\u840E",
              "en": "Prioritize private plots and let the shared garden wither.",
              "effects": {
                "h": -1,
                "so": 1
              }
            }
          ]
        }
      ];
      if (typeof module !== "undefined" && module.exports) module.exports = data;
      else root.L2_HUM = data;
    })(typeof window !== "undefined" ? window : globalThis);
  }
});

// ../home/hatch/workspace/life2-v9/js/content-filter.js
var require_content_filter = __commonJS({
  "../home/hatch/workspace/life2-v9/js/content-filter.js"(exports, module) {
    (function(root, factory) {
      if (typeof module !== "undefined" && module.exports) module.exports = factory();
      else root.L2ContentFilter = factory();
    })(typeof window !== "undefined" ? window : globalThis, function() {
      "use strict";
      function enabled() {
        try {
          return localStorage.getItem("life2.contentFilter") === "1";
        } catch (e) {
          return false;
        }
      }
      function humId(id, on) {
        return on && id === "hum_01" ? "hum_03" : id;
      }
      const causeMappings = [
        { zh: "\u81EA\u6740", en: "Suicide", soft: { zh: "\u5728\u957F\u671F\u7684\u4F4E\u8C37\u540E\u79BB\u4E16", en: "died after a long period of struggle" } },
        { zh: "\u4EA4\u901A\u4E8B\u6545", en: "Traffic accident", soft: { zh: "\u56E0\u4EA4\u901A\u610F\u5916\u79BB\u4E16", en: "died following a traffic accident" } },
        { zh: "\u5DE5\u4F24", en: "Workplace injury", soft: { zh: "\u56E0\u5DE5\u4F5C\u4E2D\u7684\u610F\u5916\u79BB\u4E16", en: "died following a workplace injury" } }
      ];
      function softenCause(value, lang, on) {
        if (!on) return value;
        const row = causeMappings.find((r) => r.zh === value || r.en.toLowerCase() === String(value).toLowerCase());
        return row ? row.soft[lang === "en" ? "en" : "zh"] : value;
      }
      function eventPool(events, on) {
        const replacements = new Map(events.filter((e) => e.lightOf).map((e) => [e.lightOf, e]));
        return events.filter((e) => !e.lightOf).map((e) => on && (e.tags || []).includes("heavy") ? replacements.get(e.id) : e).filter(Boolean);
      }
      return { enabled, humId, cause: softenCause, softenCause, causeMappings, eventPool };
    });
  }
});

// ../home/hatch/workspace/life2-v9/js/wishes.js
var require_wishes = __commonJS({
  "../home/hatch/workspace/life2-v9/js/wishes.js"(exports, module) {
    (function(root) {
      "use strict";
      var rules = [
        { id: "home", pattern: /没(?:能)?回(?:过|到)?(?:故乡|家乡)|未(?:能)?回(?:到)?(?:故乡|家乡)|never (?:returned|went back) (?:to )?(?:my |the )?(?:home|hometown)/i },
        { id: "sea", pattern: /没(?:有)?(?:见|看)过海|未(?:能)?(?:见|看)海|never (?:saw|seen|visited) the sea/i },
        { id: "book", pattern: /没(?:有)?读完|未读完|never finished (?:reading )?(?:the |a )?book/i },
        { id: "person", pattern: /没(?:有)?等到|未等到|never (?:got to meet|waited for|saw) (?:them|him|her)/i }
      ];
      function detect(record) {
        var out = [], seen = /* @__PURE__ */ new Set();
        function add(x) {
          if (seen.has(x.id) || out.length >= 3) return;
          seen.add(x.id);
          out.push(x);
        }
        (record.log || []).forEach(function(entry) {
          var text = typeof entry === "string" ? entry : String(entry.text || "");
          rules.forEach(function(rule) {
            if (rule.pattern.test(text)) add({ id: rule.id, source: "rule", text, age: entry.age });
          });
        });
        (record.looseEnds || []).forEach(function(x, i) {
          var text = String(x.choiceText || x.plantedText || "").trim();
          if (text) add({ id: "loose:" + i, source: "looseEnd", text, age: x.plantedAge, type: x.type });
        });
        return out;
      }
      function caption(w, lang) {
        var zh = { home: "\u90A3\u4E00\u5929\uFF0C\u6211\u8FD8\u60F3\u7740\u56DE\u5230\u6545\u4E61\u3002", sea: "\u90A3\u4E00\u5929\uFF0C\u6211\u8FD8\u76FC\u7740\u4EB2\u773C\u770B\u89C1\u6D77\u3002", book: "\u90A3\u4E00\u5929\uFF0C\u6211\u8FD8\u60F3\u628A\u90A3\u672C\u4E66\u8BFB\u5B8C\u3002", person: "\u90A3\u4E00\u5929\uFF0C\u6211\u8FD8\u5728\u7B49\u90A3\u4E2A\u4EBA\u3002" };
        var en = { home: "That day, I still hoped to return home.", sea: "That day, I still longed to see the sea.", book: "That day, I still wanted to finish that book.", person: "That day, I was still waiting for someone." };
        var texts = lang === "zh" ? zh : en;
        return texts[w.id] || (lang === "zh" ? "\u90A3\u4E00\u5929\uFF0C\u6211\u8FD8\u8BB0\u5F97\u81EA\u5DF1\u7684\u5FC3\u613F\uFF1A\u201C" : "That day, I still remembered my wish: \u201C") + w.text + "\u201D";
      }
      var fulfillment = {
        home: { eventIds: [], keywords: /回到(?:了)?(?:故乡|家乡)|returned (?:to )?(?:my |the )?(?:home|hometown)/i, zh: "\u56DE\u5230\u6545\u4E61", en: "returning home" },
        sea: { eventIds: ["era_future_3"], keywords: /(?:看见|见到|看到)(?:了)?(?:大)?海|(?:saw|seeing|visited) the sea/i, zh: "\u770B\u89C1\u6D77", en: "seeing the sea" },
        book: { eventIds: [], keywords: /读完(?:了)?(?:那本|这本|一本)?书|finished reading (?:the |a )?book/i, zh: "\u8BFB\u5B8C\u90A3\u672C\u4E66", en: "finishing the book" },
        person: { eventIds: ["love_x27"], keywords: /(?:终于|再次)(?:等到|见到|见到了)那个人|finally (?:met|saw) (?:them|him|her)/i, zh: "\u89C1\u5230\u90A3\u4E2A\u4EBA", en: "meeting that person" }
      };
      rules.forEach(function(rule) {
        rule.fulfillWhen = fulfillment[rule.id];
      });
      function matches(w, event, state) {
        var rule = fulfillment[w.wishKind];
        if (rule) {
          var text = event.text || "";
          return rule.eventIds.indexOf(event.id) >= 0 || !/(?:没|未|不曾|never|did not|didn't)/i.test(text) && rule.keywords.test(text) || !!(rule.state && rule.state(state, event));
        }
        return w.wishKind === "looseEnd" && !!event.choice && !!w.choiceText && event.text === w.choiceText;
      }
      function echo(w, lang) {
        var rule = fulfillment[w.wishKind];
        return lang === "zh" ? "\u66FF\u4E0A\u4E00\u4EE3\u5B8C\u6210\u4E86" + (rule ? rule.zh : "\u5FC3\u613F\uFF1A\u201C" + w.choiceText + "\u201D") + "\u3002" : "Fulfilled the previous generation\u2019s wish: " + (rule ? rule.en : "\u201C" + w.choiceText + "\u201D") + ".";
      }
      var api = { rules, detect, caption, fulfillment, matches, echo };
      if (typeof module !== "undefined" && module.exports) module.exports = api;
      if (root) root.L2Wishes = api;
    })(typeof window !== "undefined" ? window : null);
  }
});

// ../home/hatch/workspace/life2-v9/js/engine.js
var require_engine = __commonJS({
  "../home/hatch/workspace/life2-v9/js/engine.js"(exports, module) {
    (function(root, factory) {
      const api = factory(typeof module !== "undefined" && module.exports ? require_data_countries() : root.L2_COUNTRIES, typeof module !== "undefined" && module.exports ? require_data_events() : root.L2_EVENTS, typeof module !== "undefined" && module.exports ? require_data_hum() : root.L2_HUM, typeof module !== "undefined" && module.exports ? require_content_filter() : root.L2ContentFilter);
      if (typeof module !== "undefined" && module.exports) module.exports = api;
      else root.L2Engine = api;
    })(typeof window !== "undefined" ? window : globalThis, function(countries, events, hum, filter) {
      "use strict";
      const STR_ZH = { focusNames: { study: "\u5B66\u4E1A", exercise: "\u8FD0\u52A8\u953B\u70BC", social: "\u793E\u4EA4\u73A9\u4E50", reading: "\u9605\u8BFB\u6C42\u77E5", art: "\u827A\u672F\u7231\u597D", housework: "\u5E2E\u5BB6\u91CC\u5E72\u6D3B", rest: "\u4F11\u606F\u653E\u677E", games: "\u7535\u5B50\u6E38\u620F", work: "\u517C\u804C\u8D5A\u94B1", care: "\u7167\u62A4\u5BB6\u4EBA" }, eras: { past: { name: "\u8FC7\u53BB", desc: "\u51FA\u751F\u4E8E\u8F83\u65E9\u7684\u5E74\u4EE3" }, now: { name: "\u73B0\u5728", desc: "\u51FA\u751F\u4E8E\u5F53\u4E0B" }, future: { name: "\u672A\u6765", desc: "\u51FA\u751F\u4E8E\u672A\u6765\u7684\u5E74\u4EE3" } }, genderF: "\u5973", genderM: "\u7537", surnames: ["\u6797", "\u9648", "\u5468", "\u674E", "\u738B", "\u5F20", "\u4F55", "\u82CF", "\u5B89", "\u6C5F"], givenNames: ["\u9752", "\u5B81", "\u79BE", "\u7136", "\u9065", "\u660E", "\u5DDD", "\u5B89", "\u4E50", "\u8A00"], spouseNames: ["\u5C0F\u96E8", "\u963F\u5B81", "\u6653\u5DDD", "\u660E\u6708", "\u963F\u79BE"], childNames: ["\u5C0F\u6EE1", "\u661F\u661F", "\u5C0F\u821F", "\u5706\u5706"], fatherName: "\u7236\u4EB2", motherName: "\u6BCD\u4EB2", placeUrban: "\u57CE\u5E02", placeRural: "\u4E61\u6751", birthLog: "{name}\u51FA\u751F\u5728{country}\u7684{place}\u3002\uFF08{year} \u5E74\uFF09", deathLog: "\u8FD9\u4E00\u751F\u8D70\u5230\u4E86\u7EC8\u70B9\uFF0C\u6B7B\u56E0\u4E3A{cause}\u3002", lifeSummary: "{name}\u5728{country}\u5EA6\u8FC7\u4E86{age}\u5E74\u3002", marryLog: "{name}\u4E0E{spouse}\u51B3\u5B9A\u5171\u540C\u751F\u6D3B\u3002", childLog: "\u5BB6\u91CC\u8FCE\u6765\u4E86\u4E00\u4E2A\u5B69\u5B50\u3002", compMarry: "{name}\u4E0E{spouse}\u5171\u540C\u751F\u6D3B\u3002", compChild: "{name}\u8FCE\u6765\u4E86\u5B69\u5B50\u3002", compRetire: "{name}\u79BB\u5F00\u4E86\u5DE5\u4F5C\u5C97\u4F4D\u3002", compDeath: "{name}\u5728{age}\u5C81\u79BB\u4E16\uFF0C\u6B7B\u56E0\u4E3A{cause}\u3002", statNames: { hl: "\u5065\u5EB7", h: "\u5E78\u798F", sm: "\u77E5\u8BC6", so: "\u4EBA\u9645", rs: "\u97E7\u6027" }, causes: { u5: ["\u5148\u5929\u539F\u56E0", "\u611F\u67D3", "\u80BA\u708E", "\u8179\u6CFB", "\u5176\u4ED6"], u40: ["\u4EA4\u901A\u4E8B\u6545", "\u611F\u67D3", "\u5DE5\u4F24", "\u764C\u75C7", "\u81EA\u6740", "\u5176\u4ED6"], u70: ["\u5FC3\u8840\u7BA1\u75BE\u75C5", "\u764C\u75C7", "\u8111\u5352\u4E2D", "\u547C\u5438\u7CFB\u7EDF\u75BE\u75C5", "\u7CD6\u5C3F\u75C5", "\u4EA4\u901A\u4E8B\u6545", "\u5DE5\u4F24", "\u5176\u4ED6"], old: ["\u5FC3\u8840\u7BA1\u75BE\u75C5", "\u764C\u75C7", "\u8111\u5352\u4E2D", "\u547C\u5438\u7CFB\u7EDF\u75BE\u75C5", "\u7CD6\u5C3F\u75C5", "\u8870\u8001\u591A\u5668\u5B98\u8870\u7AED", "\u5176\u4ED6"], lowHealth: ["\u611F\u67D3", "\u80BA\u708E"] }, unfinishedPrefix: "\u4E0A\u4E00\u4EE3\u672A\u5B8C\u6210\u7684\u4E8B\uFF1A", milestoneTemplates: { 5: ["{age}\u5C81\u7684\u4F60\u5728{country}\u6E10\u6E10\u8BA4\u8BC6\u4E16\u754C\u3002{event}", "\u5728{country}\u8D70\u8FC7{age}\u5E74\uFF0C\u8BB0\u5FC6\u91CC\u7559\u4E0B\u4E86\uFF1A{event}", "{age}\u5C81\uFF0C{country}\u7684\u65E5\u5B50\u91CC\u6709\u8FD9\u6837\u4E00\u5E55\uFF1A{event}"], 15: ["{age}\u5C81\uFF0C\u5728{country}\u7684\u6210\u957F\u6709\u4E86\u81EA\u5DF1\u7684\u65B9\u5411\u3002{event}", "\u56DE\u671B{country}\u7684{age}\u5E74\uFF0C\u5FC3\u91CC\u6D6E\u73B0\uFF1A{event}", "{age}\u5C81\u7684\u8DEF\u8FD8\u5F88\u957F\uFF0C\u800C\u5728{country}\u4F60\u8BB0\u5F97\uFF1A{event}"], 30: ["{age}\u5C81\uFF0C{country}\u7684\u751F\u6D3B\u5DF2\u5199\u4E0B\u8BB8\u591A\u9009\u62E9\u3002{event}", "\u8D70\u5230{age}\u5C81\uFF0C\u56DE\u770B\u5728{country}\u7684\u4E00\u5E55\uFF1A{event}", "\u5728{country}\u7684\u7B2C{age}\u5E74\uFF0C\u503C\u5F97\u505C\u4E00\u505C\uFF1A{event}"], 50: ["{age}\u5C81\uFF0C\u56DE\u671B{country}\u8D70\u8FC7\u7684\u8DEF\u3002{event}", "\u5728{country}\u751F\u6D3B\u5230{age}\u5C81\uFF0C\u6709\u4E00\u4EF6\u4E8B\u4ECD\u5728\u5FC3\u91CC\uFF1A{event}", "{age}\u5C81\u7684\u4F60\u5728{country}\u56DE\u60F3\u8D77\uFF1A{event}"], 70: ["{age}\u5C81\uFF0C{country}\u7684\u5C81\u6708\u7559\u4E0B\u4E86\u81EA\u5DF1\u7684\u7EB9\u8DEF\u3002{event}", "\u8D70\u8FC7{age}\u5E74\uFF0C\u5728{country}\u4ECD\u8BB0\u5F97\uFF1A{event}", "\u5728{country}\u8FCE\u6765{age}\u5C81\uFF0C\u56DE\u60F3\u90A3\u65F6\uFF1A{event}"], 80: ["{age}\u5C81\uFF0C{country}\u7684\u4E00\u751F\u91CC\u6709\u8BB8\u591A\u503C\u5F97\u73CD\u85CF\u7684\u65F6\u523B\u3002{event}", "\u5728{country}\u8D70\u8FC7{age}\u5E74\uFF0C\u5FC3\u4E2D\u4ECD\u6709\uFF1A{event}", "{age}\u5C81\u56DE\u671B{country}\u7684\u65E5\u5B50\uFF0C\u60F3\u8D77\uFF1A{event}"] }, milestoneFallback: "\u5E73\u51E1\u7684\u65E5\u5B50\u4E5F\u5728\u6162\u6162\u751F\u957F\u3002", letterPrefix: "\n\u5341\u4E94\u5C81\u5199\u7ED9\u81EA\u5DF1\u7684\u4FE1\uFF1A", grain: { unformedName: "\u672A\u6210\u7EB9\u7406", unformedDesc: "\u8FD9\u4E00\u751F\u592A\u77ED\uFF0C\u8FD8\u6CA1\u6765\u5F97\u53CA\u5F62\u6210\u7EB9\u7406\u3002", half: "\u534A", joiner: "", descJoin: "\uFF1B", descEnd: "\u3002", axes: [{ a: "\u4F34", b: "\u4E1A", descA: "\u4E0E\u4EBA\u76F8\u4F34\u7684\u5E74\u5934\u5360\u4E86\u5927\u534A", descB: "\u7528\u5FC3\u7ECF\u8425\u81EA\u5DF1\u7684\u4E8B\u4E1A" }, { a: "\u6839", b: "\u98CE", descA: "\u5728\u719F\u6089\u7684\u5730\u65B9\u624E\u6839", descB: "\u5411\u5916\u63A2\u7D22\u7684\u811A\u6B65\u4ECE\u672A\u505C\u6B47" }, { a: "\u9759", b: "\u6F9C", descA: "\u5728\u5B89\u7A33\u4E2D\u79EF\u84C4\u529B\u91CF", descB: "\u5728\u4EBA\u751F\u7684\u8D77\u4F0F\u4E2D\u524D\u884C" }, { a: "\u4ECA", b: "\u660E", descA: "\u73CD\u60DC\u773C\u524D\u7684\u6B22\u559C", descB: "\u4E3A\u5C1A\u672A\u5230\u6765\u7684\u65E5\u5B50\u51C6\u5907" }, { a: "\u4E88", b: "\u53D6", descA: "\u5728\u4ED8\u51FA\u4E2D\u4E0E\u4EBA\u76F8\u8FDE", descB: "\u4E3A\u81EA\u5DF1\u4E89\u53D6\u751F\u6D3B\u6240\u9700" }] }, echoTypeNames: { "\u4EBA\u60C5\u503A": "\u4EBA\u60C5\u503A", "\u5065\u5EB7\u503A": "\u5065\u5EB7\u503A", "\u8D22\u52A1\u503A": "\u8D22\u52A1\u503A", "\u540D\u8A89": "\u540D\u8A89", "\u672A\u7ADF\u4E4B\u4E8B": "\u672A\u7ADF\u4E4B\u4E8B" } };
      const UNFINISHED_TYPE = "\u672A\u7ADF\u4E4B\u4E8B";
      function deepMerge(base, override) {
        const out = { ...base };
        for (const [k, v] of Object.entries(override)) {
          const plain = (x) => x !== null && typeof x === "object" && !Array.isArray(x) && Object.getPrototypeOf(x) === Object.prototype;
          out[k] = plain(v) && plain(base[k]) ? deepMerge(base[k], v) : v;
        }
        return out;
      }
      var STR = STR_ZH;
      try {
        var ov = globalThis.L2_ENGINE_I18N && globalThis.L2_LANG ? globalThis.L2_ENGINE_I18N[globalThis.L2_LANG] : null;
        if (ov) STR = deepMerge(STR_ZH, ov);
      } catch (e) {
      }
      function rep(t, values) {
        return t.replace(/\{(name|country|place|year|age|cause|spouse)\}/g, (_, k) => values[k]);
      }
      const clamp = (x, a = 0, b = 100) => Math.max(a, Math.min(b, x));
      function mulberry32(seed, count = 0) {
        let t = seed + Math.imul(count, 1831565813) >>> 0;
        function rng() {
          rng.count++;
          t += 1831565813;
          let x = t;
          x = Math.imul(x ^ x >>> 15, x | 1);
          x ^= x + Math.imul(x ^ x >>> 7, x | 61);
          return ((x ^ x >>> 14) >>> 0) / 4294967296;
        }
        rng.count = count;
        return rng;
      }
      function serialize(s) {
        return JSON.parse(JSON.stringify(s, function(k, v) {
          if (k === "rng" && typeof v === "function") return { count: v.count };
          return v;
        }));
      }
      function restore(data) {
        const s = JSON.parse(JSON.stringify(data));
        function rebind(x) {
          if (!x || !x.rng || !Number.isSafeInteger(x.rng.count) || x.rng.count < 0) throw new Error("Invalid RNG state");
          x.rng = mulberry32(x.seed, x.rng.count);
          (x.companions || []).forEach(rebind);
        }
        rebind(s);
        return s;
      }
      const focuses = [
        { id: "study", name: "\u5B66\u4E1A", effects: { sm: 3, rs: 1, h: -1 }, stages: [6, 25] },
        { id: "exercise", name: "\u8FD0\u52A8\u953B\u70BC", effects: { hl: 3, h: 1, rs: 1 }, stages: [6, 120] },
        { id: "social", name: "\u793E\u4EA4\u73A9\u4E50", effects: { so: 3, h: 2, sm: -1 }, stages: [6, 120] },
        { id: "reading", name: "\u9605\u8BFB\u6C42\u77E5", effects: { sm: 2, h: 1, rs: 1 }, stages: [6, 120] },
        { id: "art", name: "\u827A\u672F\u7231\u597D", effects: { h: 2, sm: 1, so: 1 }, stages: [6, 120] },
        { id: "housework", name: "\u5E2E\u5BB6\u91CC\u5E72\u6D3B", effects: { rs: 2, so: 1, hl: -1 }, stages: [6, 120] },
        { id: "rest", name: "\u4F11\u606F\u653E\u677E", effects: { hl: 2, h: 2 }, stages: [6, 120] },
        { id: "games", name: "\u7535\u5B50\u6E38\u620F", effects: { h: 2, sm: 1, hl: -1 }, stages: [6, 120] },
        { id: "work", name: "\u517C\u804C\u8D5A\u94B1", effects: { rs: 2, so: 1, hl: -1 }, stages: [14, 120] },
        { id: "care", name: "\u7167\u62A4\u5BB6\u4EBA", effects: { so: 2, rs: 2, h: -1 }, stages: [18, 120] }
      ];
      const ERAS = [{ id: "past", name: "\u8FC7\u53BB", desc: "\u51FA\u751F\u4E8E\u8F83\u65E9\u7684\u5E74\u4EE3" }, { id: "now", name: "\u73B0\u5728", desc: "\u51FA\u751F\u4E8E\u5F53\u4E0B" }, { id: "future", name: "\u672A\u6765", desc: "\u51FA\u751F\u4E8E\u672A\u6765\u7684\u5E74\u4EE3" }];
      if (STR !== STR_ZH) {
        focuses.forEach((f) => f.name = STR.focusNames[f.id]);
        ERAS.forEach((e) => Object.assign(e, STR.eras[e.id]));
      }
      const MILESTONES = [5, 15, 30, 50, 70, 80];
      const ageEvents = Array.from({ length: 121 }, (_, age) => events.filter((e) => e.domain !== "echo" && age >= e.ageLo && age <= e.ageHi));
      const filteredAgeEvents = ageEvents.map((pool) => filter.eventPool(pool, true));
      const unfilteredAgeEvents = ageEvents.map((pool) => filter.eventPool(pool, false));
      const echoEvents = {};
      for (const e of events) if (e.domain === "echo") (echoEvents[e.echoType] ||= []).push(e);
      const pick = (s, a) => a[Math.floor(s.rng() * a.length)];
      function weighted(s, arr, weight) {
        let total = arr.reduce((v, x) => v + weight(x), 0), r = s.rng() * total;
        for (const x of arr) {
          r -= weight(x);
          if (r < 0) return x;
        }
        return arr[arr.length - 1];
      }
      function safeName(s, name) {
        const blocked = new Set((s.avoidNames || []).map((x) => String(x).trim().toLocaleLowerCase()));
        if (!blocked.has(String(name).trim().toLocaleLowerCase())) return name;
        let i = 1, candidate;
        do {
          candidate = (STR === STR_ZH ? "\u65E0\u540D" : "Unnamed") + " " + i++;
        } while (blocked.has(candidate.toLocaleLowerCase()));
        return candidate;
      }
      function npc(s, name, age) {
        return { name, age, affinity: Math.floor(s.rng() * 101), ambition: Math.floor(s.rng() * 101), stability: Math.floor(s.rng() * 101), rel: clamp(Math.round(55 + s.rng() * 30)), memory: [] };
      }
      function newGame(seed, opts = {}) {
        const s = { seed: seed >>> 0, rng: mulberry32(seed), age: 0, dead: false, log: [], seeds: [], yearSnapshots: [], children: [], focusMain: "study", focusSub: "rest", employed: false, married: false, usedEvents: [], income: 0, incomePct: 0, debt: 0, shopItems: [], era: ["past", "now", "future"].includes(opts.era) ? opts.era : "now", ghost: !!(opts.ghost || opts.noCompanions), companions: [], companionFeed: [], echoArcs: [], milestoneSeen: [], pendingMilestone: null, letterText: "", canWriteLetter: false, generation: 1, familyLine: [], focusChanges: 0, counters: { focusYears: {}, domainChoices: {}, employedYears: 0, marriedYears: 0, moves: 0, echoFiredByType: {}, seedsPlantedByType: {}, negativeRelChoices: 0 } };
        s.humDisabled = !!opts.humDisabled;
        s.avoidNames = Array.isArray(opts.avoidNames) ? opts.avoidNames.slice() : [];
        s.eraLabel = ERAS.find((e) => e.id === s.era).name;
        s.birthYear = s.era === "past" ? 1950 + Math.floor(s.rng() * 20) : s.era === "future" ? 2050 + Math.floor(s.rng() * 15) : 2026;
        s.lifeExpAdj = s.era === "past" ? -6 : s.era === "future" ? 4 : 0;
        s.infantMortAdj = s.era === "past" ? 1.8 : s.era === "future" ? 0.5 : 1;
        const lin = opts.lineage;
        s.country = opts.countryId && countries.find((c) => c.id === opts.countryId) || lin && countries.find((c) => c.id === lin.parentCountryId) || weighted(s, countries, (x) => opts.sampling === "population" ? x.population : x.birthWeight);
        s.gender = s.rng() < 0.5 ? STR.genderF : STR.genderM;
        s.urban = s.rng() < 0.55;
        s.q = weighted(s, [1, 2, 3, 4, 5], (x) => [25, 27, 24, 16, 8][x - 1]);
        if (lin) s.q = clamp(3 + (lin.parentNetWorthPct >= 60 ? 1 : lin.parentNetWorthPct < 25 ? -1 : 0) + (s.rng() < 0.3 ? s.rng() < 0.5 ? -1 : 1 : 0), 1, 5);
        s.name = pick(s, STR.surnames) + (STR === STR_ZH ? "" : " ") + pick(s, STR.givenNames);
        s.name = safeName(s, s.name);
        s.father = npc(s, STR.fatherName, 22 + Math.floor(s.rng() * 16));
        s.mother = npc(s, STR.motherName, 20 + Math.floor(s.rng() * 14));
        s.spouse = null;
        if (lin) {
          s.name = lin.childName || s.name;
          s.father.name = lin.parentName || s.father.name;
          s.father.affinity = clamp(50 + ((lin.parentGrain && lin.parentGrain.axes && lin.parentGrain.axes[0] ? lin.parentGrain.axes[0].level !== lin.parentGrain.axes[0].b : (lin.parentGrain && lin.parentGrain.name || "").includes("\u4F34")) ? 15 : 0));
          s.father.rel = clamp(55 + Math.round(s.father.affinity / 5));
          s.generation = (lin.parentGeneration || 1) + 1;
          s.familyLine = [...lin.familyLine || [], { name: lin.parentName, country: s.country.name, deathAge: lin.parentDeathAge, grain: lin.parentGrain, era: lin.parentEra || s.era }];
          for (const w of lin.parentWishes || []) if (!(lin.parentWishFulfilledBy || {})[w.id]) s.seeds.push({ type: UNFINISHED_TYPE, wishId: w.id, sourceLifeId: lin.parentLifeId, wishKind: w.source === "looseEnd" ? "looseEnd" : w.id, choiceText: w.text, plantedText: STR.unfinishedPrefix + w.text, plantedAge: 0, fired: false, expired: false });
          for (const seed2 of lin.parentUnfinished || []) if (seed2.type === UNFINISHED_TYPE && !seed2.fired && !seed2.expired) s.seeds.push({ ...seed2, plantedAge: 0, plantedText: STR.unfinishedPrefix + (seed2.plantedText || ""), dueAge: 18 + Math.floor(s.rng() * 23), fired: false, expired: false });
        }
        s.hl = clamp(Math.round(78 + (s.q - 3) * 3 - s.country.infantMort * s.infantMortAdj / 12 + (s.rng() * 12 - 6)), 40, 95);
        s.h = Math.round(52 + s.rng() * 16);
        s.sm = 50;
        s.so = Math.round(49 + s.rng() * 12);
        s.rs = Math.round(40 + s.rng() * 10);
        s.netWorth = Math.round(s.q * s.q * 1200 * (0.5 + s.country.gdpRank));
        s.log.push({ age: 0, kind: "system", text: rep(STR.birthLog, { name: s.name, country: s.country.name, place: s.urban ? STR.placeUrban : STR.placeRural, year: s.birthYear }) });
        s.yearSnapshots.push({ age: 0, h: s.h, hl: s.hl, sm: s.sm, so: s.so, rs: s.rs, incomePct: 0, netWorth: s.netWorth });
        if (!s.ghost) for (let i = 0; i < 4; i++) s.companions.push(newGame(Math.floor(s.rng() * 4294967296), { ghost: true, humDisabled: true, era: s.era, avoidNames: s.avoidNames, sampling: opts.sampling }));
        return s;
      }
      function format(s, t) {
        return t.replace(/\{(name|country|father|mother)\}/g, (_, k) => k === "country" ? s.country.name : k === "name" ? s.name : s[k].name);
      }
      function apply(s, effects) {
        if (!effects) return "";
        let parts = [];
        for (const [k, v] of Object.entries(effects)) {
          if (["hl", "h", "sm", "so", "rs"].includes(k)) {
            let old = s[k];
            s[k] = clamp(Math.round(old + v));
            let d = s[k] - old;
            if (d) parts.push(STR.statNames[k] + (d > 0 ? "+" : "") + d);
          }
        }
        return parts.join(" \xB7 ");
      }
      const shopDurables = [["apartment", "\u516C\u5BD3", "Apartment", 36], ["house", "\u4F4F\u5B85", "House", 72], ["car", "\u6C7D\u8F66", "Car", 14], ["bicycle", "\u81EA\u884C\u8F66", "Bicycle", 1], ["piano", "\u94A2\u7434", "Piano", 6], ["guitar", "\u5409\u4ED6", "Guitar", 2], ["camera", "\u76F8\u673A", "Camera", 3], ["study", "\u4E66\u623F", "Study", 8], ["gym", "\u5065\u8EAB\u5668\u6750", "Exercise equipment", 4], ["books", "\u85CF\u4E66", "Book collection", 2], ["easel", "\u753B\u67B6", "Easel", 2], ["garden", "\u56ED\u827A\u5DE5\u5177", "Garden tools", 2], ["computer", "\u7535\u8111", "Computer", 3], ["furniture", "\u5BB6\u5177", "Furniture", 5]].map(([id, zh, en, months]) => ({ id, zh, en, months }));
      const shopServices = [["travel", "\u957F\u9014\u65C5\u884C", "Long-distance travel", 4, { h: 5, so: 2 }], ["course", "\u804C\u4E1A\u8BFE\u7A0B", "Career course", 3, { sm: 4 }], ["checkup", "\u5168\u9762\u4F53\u68C0", "Health checkup", 2, { hl: 4 }], ["counseling", "\u5FC3\u7406\u54A8\u8BE2", "Counseling", 2, { h: 4 }], ["concert", "\u97F3\u4E50\u4F1A", "Concert", 1, { h: 3, so: 1 }], ["familyMeal", "\u5BB6\u5EAD\u805A\u9910", "Family meal", 1, { h: 2, so: 3 }], ["retreat", "\u4F11\u517B\u5047\u671F", "Rest retreat", 3, { h: 4, hl: 2 }]].map(([id, zh, en, months, effects]) => ({ id, zh, en, months, effects }));
      function shopPrice(s, item) {
        const band = s.incomePct < 25 ? 0.75 : s.incomePct < 50 ? 1 : s.incomePct < 75 ? 1.2 : 1.5;
        return Math.max(1, Math.round(Math.max(100, (Number(s.income) || 0) / 12) * item.months * band));
      }
      function shopBuy(s, id) {
        const item = shopDurables.concat(shopServices).find((x) => x.id === id), owned = s.shopItems || (s.shopItems = []);
        if (!item || s.dead || s.age < 18 || shopDurables.includes(item) && owned.includes(id)) return false;
        const price = shopPrice(s, item);
        if (s.netWorth < price) return false;
        s.netWorth -= price;
        if (item.effects) apply(s, item.effects);
        else {
          owned.push(id);
          apply(s, { h: 1, so: 1 });
        }
        s.log.push({ age: s.age, kind: "shop", text: (STR === STR_ZH ? "\u8D2D\u4E70\u4E86" : "Purchased ") + (STR === STR_ZH ? item.zh : item.en) });
        return true;
      }
      function creditLimit(s) {
        const pct = Number(s.incomePct) || 0;
        return s.age < 18 ? 0 : Math.floor(Math.max(0, Number(s.income) || 0) / 12 * (pct < 25 ? 2 : pct < 50 ? 4 : pct < 75 ? 6 : 8));
      }
      function borrow(s, amount) {
        amount = Math.floor(Number(amount));
        if (s.dead || !Number.isFinite(amount) || amount <= 0 || amount > creditLimit(s) - (s.debt || 0)) return false;
        s.debt = (s.debt || 0) + amount;
        s.netWorth += amount;
        s.log.push({ age: s.age, kind: "credit", text: STR === STR_ZH ? "\u529E\u7406\u4E86\u501F\u6B3E" : "Took out a loan" });
        return true;
      }
      function repay(s, amount) {
        amount = Math.floor(Number(amount));
        if (s.dead || !Number.isFinite(amount) || amount <= 0 || amount > (s.debt || 0) || amount > s.netWorth) return false;
        s.debt -= amount;
        s.netWorth -= amount;
        s.log.push({ age: s.age, kind: "credit", text: STR === STR_ZH ? "\u507F\u8FD8\u4E86\u503A\u52A1" : "Repaid debt" });
        return true;
      }
      const hobbyIds = ["music", "painting", "sports", "gardening", "fishing", "reading", "cooking", "craft"];
      function practiceHobby(s, id) {
        if (!hobbyIds.includes(id)) return;
        s.hobbies = s.hobbies || {};
        const h = s.hobbies[id] || (s.hobbies[id] = { level: 1, xp: 0 });
        if (h.level < 5) {
          h.xp++;
          if (h.xp >= 2) {
            h.level++;
            h.xp = 0;
          }
        }
      }
      function matches(s, e) {
        const c = e.cond || {};
        return (!c.hobby || s.hobbies && s.hobbies[c.hobby] && s.hobbies[c.hobby].level >= c.hobbyLevel) && (!e.era || e.era.includes(s.era)) && s.age >= e.ageLo && s.age <= e.ageHi && (c.minSm == null || s.sm >= c.minSm) && (c.maxSm == null || s.sm <= c.maxSm) && (c.minHl == null || s.hl >= c.minHl) && (!c.q || c.q.includes(s.q)) && (!c.incomeGroup || c.incomeGroup.includes(s.country.incomeGroup)) && (c.urban == null || s.urban === c.urban) && (c.employed == null || s.employed === c.employed) && (c.married == null || s.married === c.married) && (c.hasChild == null || s.children.length > 0 === c.hasChild) && (!c.focus || s.focusMain === c.focus || s.focusSub === c.focus) && (!c.npcMemory || [s.father, s.mother, s.spouse].some((n) => n && n.memory.includes(c.npcMemory)));
      }
      function choice(s, e, index) {
        let c = e.choices[clamp(Math.floor(Number(index) || 0), 0, e.choices.length - 1)];
        let summary = apply(s, c.effects);
        s.counters.domainChoices[e.domain] = (s.counters.domainChoices[e.domain] || 0) + 1;
        if (e.domain === "society") {
          s.counters._moveUnits = (s.counters._moveUnits || 0) + 0.5;
          s.counters.moves = Math.round(s.counters._moveUnits);
        }
        if (c.relEffect && c.relEffect.delta < 0) s.counters.negativeRelChoices++;
        if (c.incomeEffect) s.income += c.incomeEffect;
        if (c.memory && s[c.memory]) s[c.memory].memory.push(c.id || e.id + "_" + index);
        if (c.relEffect && s[c.relEffect.who]) s[c.relEffect.who].rel = clamp(s[c.relEffect.who].rel + c.relEffect.delta);
        if (c.seed && s.rng() < 0.55) {
          let [lo, hi] = c.seed.delay;
          s.counters.seedsPlantedByType[c.seed.type] = (s.counters.seedsPlantedByType[c.seed.type] || 0) + 1;
          s.seeds.push({ type: c.seed.type, plantedAge: s.age, plantedText: format(s, e.text), choiceText: c.text, dueAge: s.age + lo + Math.floor(s.rng() * (hi - lo + 1)), strength: c.seed.strength, fired: false, expired: false });
        }
        s.log.push({ age: s.age, kind: "choice", text: c.text, effects: summary, hum: !!e.hum, familiar: !!e.familiar, humId: e.hum ? e.id : void 0 });
        fulfillWishes(s, { id: c.id || e.id + "_" + index, text: c.text, choice: true });
      }
      function finishYear(s) {
        for (const seed of s.seeds) {
          if (seed.wishId) continue;
          if (seed.fired || seed.expired || s.age < seed.dueAge) continue;
          if (s.age > seed.dueAge + 2) {
            seed.expired = true;
            continue;
          }
          if (s.rng() < Math.min(1, 0.25 + 0.05 * seed.strength)) {
            const pool = echoEvents[seed.type] || [];
            if (!pool.length) continue;
            const e = pick(s, pool);
            seed.fired = true;
            s.counters.echoFiredByType[seed.type] = (s.counters.echoFiredByType[seed.type] || 0) + 1;
            s.echoArcs.push({ plantedAge: seed.plantedAge, firedAge: s.age, type: seed.type, plantedText: seed.plantedText, choiceText: seed.choiceText, firedText: format(s, e.text) });
            s.log.push({ age: s.age, kind: "echo", text: format(s, e.text), effects: apply(s, e.effects), source: e.source, backlink: { plantedAge: seed.plantedAge, plantedText: seed.plantedText, choiceText: seed.choiceText } });
          }
        }
        for (const n of [s.father, s.mother, s.spouse, ...s.children]) if (n) {
          n.age++;
          if (n.rel != null) n.rel = clamp(n.rel + (s.rng() < 0.12 ? s.rng() < 0.5 ? -1 : 1 : 0));
        }
        for (const [role, n] of [["father", s.father], ["mother", s.mother], ["spouse", s.spouse]]) if (n && !n.dead) {
          const r = mulberry32((s.seed ^ Math.imul(s.age, 2654435761) ^ { father: 1178686536, mother: 1297044552, spouse: 1397772117 }[role]) >>> 0);
          if (!Number.isFinite(n.age)) n.age = s.age + 25 + Math.floor(r() * 11);
          const exp = s.country.lifeExp + s.lifeExpAdj, risk2 = (5e-4 + Math.exp((n.age - exp) / 10) * 0.032) * (role === "spouse" ? 0.3 : 0.45);
          if (n.age >= 110 || r() < risk2) {
            n.dead = true;
            n.deathAge = n.age;
            s.log.push({ age: s.age, kind: "family-death", role, text: STR === STR_ZH ? `${n.name}\u5728${n.age}\u5C81\u79BB\u4E16\u3002` : `${n.name} died at age ${n.age}.` });
          }
        }
        if (s.age >= 18 && s.age < 65) {
          if (!s.employed && s.rng() < 0.22) s.employed = true;
          if (s.employed && s.rng() < 0.015) s.employed = false;
        }
        if (s.age >= 65) s.employed = false;
        s.incomePct = clamp(Math.round(100 * (0.22 * s.country.gdpRank + 0.45 * s.sm / 100 + 0.15 * s.q / 5 + (s.employed ? 0.18 : 0.03))));
        s.income = s.employed ? Math.round((3e3 + 3e4 * s.country.gdpRank) * (0.35 + s.sm / 100) * (0.8 + s.rng() * 0.4)) : s.age >= 65 ? Math.round((1e3 + 1e4 * s.country.gdpRank) * s.sm / 100) : 0;
        s.netWorth = Math.max(0, Math.round(s.netWorth + s.income * (s.employed ? 0.12 : 0.04) + (s.focusMain === "work" && s.age >= 14 ? 500 : 0)));
        if (s.debt > 0) {
          const interest = Math.ceil(s.debt * 0.05);
          s.netWorth -= interest;
        }
        if ((s.shopItems || []).length) apply(s, { h: 1, so: 1 });
        s.counters.employedYears += s.employed ? 1 : 0;
        s.counters.marriedYears += s.married ? 1 : 0;
        s.yearSnapshots.push({ age: s.age, h: s.h, hl: s.hl, sm: s.sm, so: s.so, rs: s.rs, incomePct: s.incomePct, netWorth: s.netWorth });
        let risk = s.age <= 1 ? s.country.infantMort * s.infantMortAdj / 1e3 : s.age < 5 ? s.country.infantMort * s.infantMortAdj / 5e3 : 5e-4 + Math.exp((s.age - (s.country.lifeExp + s.lifeExpAdj)) / 10) * 0.032;
        risk *= clamp(1 + (60 - s.hl) / 90, 0.35, 2.5);
        if (s.age >= 110 || s.rng() < risk) {
          s.dead = true;
          s.deathAge = s.age;
          let causes = (s.age < 5 ? STR.causes.u5 : s.age < 40 ? STR.causes.u40 : s.age < 70 ? STR.causes.u70 : STR.causes.old).slice();
          if (s.country.healthAccess < 0.6) causes.push(...STR.causes.lowHealth);
          const region = s.country.region, group = s.age < 5 ? "u5" : s.age < 40 ? "u40" : s.age < 70 ? "u70" : "old";
          const pattern = { africa: { u5: [1, 2], u40: [1], u70: [0], old: [0] }, southAsia: { u5: [1, 2], u40: [1], u70: [0, 4], old: [0] }, southEastAsia: { u5: [1], u40: [1], u70: [2], old: [2] }, eastAsia: { u5: [0], u40: [3], u70: [1, 2], old: [1, 2] }, europe: { u5: [0], u40: [3], u70: [0, 1], old: [0, 1] }, americas: { u5: [0], u40: [0], u70: [0, 1], old: [0, 1] }, mideast: { u5: [1], u40: [0], u70: [0, 4], old: [0] }, oceania: { u5: [0], u40: [0], u70: [0, 4], old: [0] } };
          for (const i of (pattern[region] || pattern.europe)[group] || []) causes.push(STR.causes[group][i]);
          s.deathCause = pick(s, causes);
          s.log.push({ age: s.age, kind: "system", text: rep(STR.deathLog, { cause: s.deathCause }) });
          s.grain = computeGrain(s);
          s.stats = { grain: s.grain, echoArcs: s.echoArcs.length, companions: companionSummary(s), seedsPlanted: s.seeds.length, seedsFired: s.seeds.filter((x) => x.fired).length, lifeSummary: rep(STR.lifeSummary, { name: s.name, country: s.country.name, age: s.age }) };
        }
        s._year = null;
        advanceCompanions(s);
        if (s.dead) s.stats.companions = companionSummary(s);
        if (!s.ghost && MILESTONES.includes(s.age) && !s.milestoneSeen.includes(s.age)) {
          s.milestoneSeen.push(s.age);
          s.pendingMilestone = makeMilestone(s);
          if (s.age === 15) s.canWriteLetter = true;
        }
        if (s.ghost) s.pendingMilestone = null;
      }
      function humForYear(s) {
        if (s.humDisabled || s.age < 18) return null;
        const r = mulberry32((s.seed ^ Math.imul(s.age, 2654435761) ^ 4740429) >>> 0);
        if (r() >= 0.024) return null;
        const selected = hum[Math.floor(r() * hum.length)], item = hum.find((x) => x.id === filter.humId(selected.id, filter.enabled())) || selected, lang = typeof globalThis.L2_LANG === "string" && globalThis.L2_LANG === "en" ? "en" : "zh";
        let seen = s.humSeen || [];
        try {
          const stored = JSON.parse(localStorage.getItem("life2.humSeen") || "[]");
          if (Array.isArray(stored)) seen = Array.from(new Set(seen.concat(stored.filter((x) => typeof x === "string"))));
        } catch (_) {
        }
        const familiar = seen.includes(item.id);
        if (!familiar) seen.push(item.id);
        s.humSeen = seen;
        try {
          localStorage.setItem("life2.humSeen", JSON.stringify(seen));
        } catch (_) {
        }
        return { id: item.id, tag: item.tag, hum: true, familiar, domain: "hum", text: item[lang], choices: item.choices.map((c) => ({ text: c[lang], effects: c.effects })) };
      }
      function stepYear(s, chooseFn) {
        if (s.dead || s.pendingMilestone) return s;
        if (!s._year) {
          s.age++;
          if (s.age >= 6 && s.hobbyActive) practiceHobby(s, s.hobbyActive);
          if (s.age >= 6) {
            for (const id of /* @__PURE__ */ new Set([s.focusMain, s.focusSub])) {
              const f = focuses.find((x) => x.id === id && s.age >= x.stages[0] && s.age <= x.stages[1]);
              if (f) s.counters.focusYears[id] = (s.counters.focusYears[id] || 0) + 1;
            }
            const focus = s.focusMain + "|" + s.focusSub;
            if (s._lastFocus && s._lastFocus !== focus) s.focusChanges++;
            s._lastFocus = focus;
          }
          if (s.age >= 6) {
            const totals = {};
            for (const [id, w] of [[s.focusMain, 0.7], [s.focusSub, 0.3]]) {
              const f = focuses.find((x) => x.id === id && s.age >= x.stages[0] && s.age <= x.stages[1]);
              if (f) for (const [k, v] of Object.entries(f.effects)) totals[k] = (totals[k] || 0) + v * w;
            }
            for (const k in totals) totals[k] = Math.round(totals[k]);
            apply(s, totals);
          }
          if (!s.spouse && s.age >= 18) {
            const mu = s.gender === STR.genderF ? s.country.marryF : s.country.marryM;
            const center = Math.max(mu, 18), sigma = 2, pMax = 0.38;
            const p = pMax * Math.exp(-Math.pow(s.age - center, 2) / (2 * sigma * sigma));
            if (s.rng() < p) {
              s.spouse = npc(s, safeName(s, pick(s, STR.spouseNames)), s.age + Math.floor(s.rng() * 7) - 3);
              s.married = true;
              s.log.push({ age: s.age, kind: "event", text: rep(STR.marryLog, { name: s.name, spouse: s.spouse.name }) });
            }
          }
          s._year = { remaining: 1 + Math.floor(s.rng() * 3), current: null };
        }
        const y = s._year;
        while (y.remaining > 0) {
          if (!y.current) {
            const pool = (filter.enabled() ? filteredAgeEvents : unfilteredAgeEvents)[Math.min(s.age, 120)].filter((e3) => !s.usedEvents.includes(e3.id) && !s.usedEvents.includes(e3.lightOf) && matches(s, e3));
            if (!pool.length) {
              y.remaining = 0;
              break;
            }
            const e2 = weighted(s, pool, (e3) => e3.weight * (e3.domain === "family" ? 0.5 + (s.father.rel + s.mother.rel) / 200 : 1));
            y.current = e2;
            s.usedEvents.push(e2.id);
            if (e2.lightOf) s.usedEvents.push(e2.lightOf);
            if (e2.domain === "family" && s.spouse && s.age < 45 && s.children.length < 3 && s.rng() < 0.12) {
              s.children.push(npc(s, safeName(s, pick(s, STR.childNames)), 0));
              s.log.push({ age: s.age, kind: "event", text: STR.childLog });
            }
            s.log.push({ age: s.age, kind: "event", eventId: e2.id, text: format(s, e2.text), effects: apply(s, e2.effects), fact: e2.fact, source: e2.source });
            fulfillWishes(s, { id: e2.id, text: format(s, e2.text) });
          }
          const e = y.current;
          if (e.choices) {
            const selected = chooseFn ? chooseFn(e, s) : Math.floor(s.rng() * e.choices.length);
            if (selected == null) {
              s.pendingChoice = e;
              return s;
            }
            choice(s, e, selected);
            s.pendingChoice = null;
          }
          y.current = null;
          y.remaining--;
        }
        if (!y.humDone) {
          y.humDone = true;
          const e = humForYear(s);
          if (e) {
            y.humChoice = e;
            s.log.push({ age: s.age, kind: "event", text: e.text, hum: true, familiar: e.familiar, humId: e.id });
          }
        }
        if (y.humChoice) {
          const e = y.humChoice;
          let selected = 0;
          if (chooseFn) {
            const originalRng = s.rng;
            s.rng = mulberry32((s.seed ^ Math.imul(s.age, 2246822507)) >>> 0);
            try {
              selected = chooseFn(e, s);
            } finally {
              s.rng = originalRng;
            }
          }
          if (selected == null) {
            s.pendingChoice = e;
            return s;
          }
          choice(s, e, selected);
          s.pendingChoice = null;
          y.humChoice = null;
        }
        finishYear(s);
        return s;
      }
      function fulfillWishes(s, event, store) {
        const W = typeof module !== "undefined" && module.exports ? require_wishes() : globalThis.L2Wishes;
        if (!W) return;
        for (const seed of s.seeds) {
          if (!seed.wishId || seed.fired || !W.matches(seed, event, s)) continue;
          const M = store || typeof window !== "undefined" && window.L2Memorial;
          const parent = M && M.get(seed.sourceLifeId);
          if (!parent) continue;
          const completed = parent.wishFulfilledBy || {};
          if (completed[seed.wishId]) {
            seed.fired = true;
            continue;
          }
          const by = { byName: s.name, byAge: s.age, atYear: s.birthYear + s.age };
          completed[seed.wishId] = by;
          M.update(seed.sourceLifeId, { wishFulfilledBy: completed });
          seed.fired = true;
          const text = W.echo(seed, typeof globalThis.L2_LANG === "string" ? globalThis.L2_LANG : "zh");
          s.log.push({ age: s.age, kind: "echo", text, wishId: seed.wishId, sourceLifeId: seed.sourceLifeId });
        }
      }
      function companionSummary(s) {
        return s.companions.map((c) => ({ name: c.name, country: c.country.name, deathAge: c.deathAge || null, deathCause: c.deathCause || null, alive: !c.dead }));
      }
      function advanceCompanions(s) {
        for (let i = 0; i < s.companions.length; i++) {
          const c = s.companions[i];
          if (c.dead) continue;
          const before = { married: c.married, children: c.children.length, employed: c.employed };
          stepYear(c, (e, state) => Math.floor(state.rng() * e.choices.length));
          const add = (kind, text) => s.companionFeed.push({ age: s.age, compIndex: i, kind, text });
          if (!before.married && c.married) add("marry", rep(STR.compMarry, { name: c.name, spouse: c.spouse.name }));
          if (c.children.length > before.children) add("child", rep(STR.compChild, { name: c.name }));
          if (before.employed && !c.employed && c.age >= 60) add("retire", rep(STR.compRetire, { name: c.name }));
          if (c.dead) add("death", rep(STR.compDeath, { name: c.name, age: c.deathAge, cause: c.deathCause }));
        }
      }
      function makeMilestone(s) {
        const entries = s.log.filter((l) => l.age >= s.age - 5 && l.age <= s.age && l.kind !== "system");
        const score = (l) => (l.kind === "choice" || l.kind === "echo" ? 1e3 : 0) + (String(l.effects || "").match(/[+-]\d+/g) || []).reduce((a, n) => a + Math.abs(Number(n)), 0);
        const event = entries.sort((a, b) => score(b) - score(a))[0];
        const templates = STR.milestoneTemplates;
        let reflection = pick(s, templates[s.age]).replace("{age}", s.age).replace("{country}", s.country.name).replace("{event}", event ? event.text : STR.milestoneFallback);
        if (s.age === 50 && (s.letterText || s.letter)) reflection += STR.letterPrefix + (s.letterText || s.letter);
        return { age: s.age, reflection, companionRows: s.companions.map((c) => ({ name: c.name, country: c.country.name, age: c.age, h: c.h, incomePct: c.incomePct, married: c.married, children: c.children.length, dead: c.dead })) };
      }
      function computeGrain(s) {
        if (s.age < 18) return { name: STR.grain.unformedName, axes: [], desc: STR.grain.unformedDesc };
        const f = s.counters.focusYears, d = s.counters.domainChoices, e = s.counters.echoFiredByType, p = s.counters.seedsPlantedByType;
        const n = (o, k) => o[k] || 0;
        const values = [["together", STR.grain.axes[0].a, STR.grain.axes[0].b, s.counters.marriedYears + s.children.length * 4 + n(d, "family") * 1.5 + n(f, "care"), s.counters.employedYears + n(d, "career") * 1.5, STR.grain.axes[0].descA, STR.grain.axes[0].descB], ["roots", STR.grain.axes[1].a, STR.grain.axes[1].b, s.age * 0.4 + n(f, "housework") + n(f, "care"), n(d, "society") * 2 + n(f, "social") + n(f, "games") * 0.5, STR.grain.axes[1].descA, STR.grain.axes[1].descB], ["stillness", STR.grain.axes[2].a, STR.grain.axes[2].b, n(f, "rest") + s.counters.employedYears * 0.5, n(d, "career") + n(d, "society") + s.focusChanges, STR.grain.axes[2].descA, STR.grain.axes[2].descB], ["today", STR.grain.axes[3].a, STR.grain.axes[3].b, n(f, "art") + n(f, "games") + s.yearSnapshots.filter((x) => x.age > 0 && x.h >= 60).length, n(f, "study") + n(f, "reading") + n(d, "education") * 1.5, STR.grain.axes[3].descA, STR.grain.axes[3].descB], ["give", STR.grain.axes[4].a, STR.grain.axes[4].b, n(e, "\u4EBA\u60C5\u503A") * 2 + n(f, "care") + n(d, "family"), n(p, "\u8D22\u52A1\u503A") * 2 + s.counters.negativeRelChoices, STR.grain.axes[4].descA, STR.grain.axes[4].descB]];
        const axes = values.map(([key, a, b, va, vb]) => ({ key, a, b, va, vb, level: Math.abs(va - vb) < (va + vb) * 0.15 || va + vb === 0 ? STR.grain.half : va >= vb ? a : b }));
        return { name: axes.map((x) => x.level === STR.grain.half ? x.a : x.level).join(STR.grain.joiner), axes, desc: axes.map((x, i) => values[i][x.level === x.b ? 6 : 5]).join(STR.grain.descJoin) + STR.grain.descEnd };
      }
      return { newGame, stepYear, shopDurables, shopServices, shopPrice, shopBuy, creditLimit, borrow, repay, practiceHobby, matches, hobbyIds, fulfillWishes, serialize, restore, focuses, mulberry32, ERAS, MILESTONES, computeGrain, strings: STR, echoTypeName: function(t) {
        return STR.echoTypeNames && STR.echoTypeNames[t] || t;
      } };
    });
  }
});

// ../home/hatch/workspace/life2-v9/js/life2-sdk.js
var require_life2_sdk = __commonJS({
  "../home/hatch/workspace/life2-v9/js/life2-sdk.js"(exports, module) {
    (function(root, factory) {
      if (typeof module === "object" && module.exports) module.exports = factory(require_engine(), require_data_countries());
      else root.Life2SDK = factory(root.L2Engine, root.L2_COUNTRIES);
    })(typeof globalThis !== "undefined" ? globalThis : exports, function(E, countries) {
      "use strict";
      function simulate(options) {
        options = options || {};
        const seed = options.seed == null ? 1 : Number(options.seed);
        if (!Number.isInteger(seed) || seed < 0 || seed > 4294967295) throw Error("seed must be an unsigned 32-bit integer");
        if (options.countryId && !countries.some((c) => c.id === options.countryId)) throw Error("Unknown country");
        if (options.era && !["past", "now", "future"].includes(options.era)) throw Error("Unknown era");
        const s = E.newGame(seed, { ghost: true, countryId: options.countryId, era: options.era || "now" });
        while (!s.dead) {
          E.stepYear(s, (event, state) => Math.floor(state.rng() * event.choices.length));
          if (s.age > 120) throw Error("Simulation exceeded age limit");
        }
        return { seed: s.seed, name: s.name, countryId: s.country.id, countryName: s.country.name, birthYear: s.birthYear, deathAge: s.deathAge, deathCause: s.deathCause, grain: s.grain, married: s.married, log: s.log };
      }
      return { simulate, countries };
    });
  }
});

// ../home/hatch/workspace/life2-v9/backend/entry.js
var import_data_countries = __toESM(require_data_countries());
var import_data_events = __toESM(require_data_events());
var import_data_hum = __toESM(require_data_hum());
var import_content_filter = __toESM(require_content_filter());
var import_engine = __toESM(require_engine());
var import_life2_sdk = __toESM(require_life2_sdk());

// ../home/hatch/workspace/life2-v9/backend/worker.js
var SENSITIVE_WORDS = ["fuck", "shit", "\u64CD\u4F60\u5988"];
var cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, Authorization" };
function json(value, status = 200) {
  return new Response(JSON.stringify(value), { status, headers: { ...cors, "Content-Type": "application/json; charset=utf-8" } });
}
function valid(r) {
  return r && typeof r === "object" && !Array.isArray(r) && typeof r.name === "string" && r.name.trim().length > 0 && r.name.length <= 40 && typeof r.countryName === "string" && r.countryName.trim().length > 0 && Number.isInteger(r.birthYear) && Number.isInteger(r.deathAge) && r.deathAge >= 0 && r.deathAge <= 130 && (r.epitaph === void 0 || typeof r.epitaph === "string" && r.epitaph.length <= 300);
}
function mask(text) {
  for (const word of SENSITIVE_WORDS) if (word) text = text.split(word).join("*".repeat(word.length));
  return text;
}
function unpack(row) {
  return { ...JSON.parse(row.data), id: row.id, ts: row.ts, candles: row.candles, messages: JSON.parse(row.messages) };
}
async function digest(s) {
  return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s))), (b) => b.toString(16).padStart(2, "0")).join("");
}
async function body(req, limit = 32768) {
  const bytes = await req.arrayBuffer();
  if (bytes.byteLength > limit) throw new Error("Body too large");
  try {
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch (_) {
    throw new Error("Invalid JSON");
  }
}
var worker_default = { async fetch(req, env) {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  const url = new URL(req.url), path = url.pathname, db = env.DB, ip = req.headers.get("CF-Connecting-IP") || "unknown";
  try {
    if (path === "/v1/lives" && req.method === "POST") {
      const token = (req.headers.get("Authorization") || "").match(/^Bearer (.+)$/);
      if (!token) return json({ error: "API key required" }, 401);
      const r = await body(req);
      if (!r || !Number.isInteger(r.seed) || r.seed < 0 || r.seed > 4294967295 || r.era && !["past", "now", "future"].includes(r.era) || r.countryId && !globalThis.Life2SDK.countries.some((c) => c.id === r.countryId)) return json({ error: "Invalid parameters" }, 400);
      const hash = await digest(token[1]);
      const row = await db.prepare("SELECT quota,used FROM engine_keys WHERE key_hash=?").bind(hash).first();
      if (!row) return json({ error: "Invalid API key" }, 401);
      const life = globalThis.Life2SDK.simulate(r);
      const updated = await db.prepare("UPDATE engine_keys SET used=used+1 WHERE key_hash=? AND used<quota").bind(hash).run();
      if (!updated.meta.changes) return json({ error: "Quota exceeded" }, 429);
      return json({ life, usage: { used: row.used + 1, quota: row.quota } });
    }
    if (req.method === "POST") {
      const key = "post:" + ip + ":" + Math.floor(Date.now() / 6e4);
      const rate = await db.prepare("INSERT INTO rate_limits (key,count) VALUES (?,1) ON CONFLICT(key) DO UPDATE SET count=count+1 RETURNING count").bind(key).first();
      if (rate.count > 60) return json({ error: "Rate limit exceeded" }, 429);
    }
    if (path === "/api/class/create" && req.method === "POST") {
      for (let i = 0; i < 20; i++) {
        const bytes = new Uint32Array(1);
        crypto.getRandomValues(bytes);
        const code = String(bytes[0] % 1e6).padStart(6, "0");
        const result = await db.prepare("INSERT OR IGNORE INTO classes (code,created) VALUES (?,?)").bind(code, Date.now()).run();
        if (result.meta.changes) return json({ code });
      }
      return json({ error: "Unable to create class" }, 503);
    }
    if (path === "/api/class/join" && req.method === "POST") {
      const r = await body(req);
      if (!r || !/^\d{6}$/.test(r.code) || typeof r.name !== "string" || !r.name.trim() || r.name.length > 40) return json({ error: "Invalid member" }, 400);
      const room = await db.prepare("SELECT code FROM classes WHERE code=?").bind(r.code).first();
      if (!room) return json({ error: "Class not found" }, 404);
      const token = crypto.randomUUID();
      await db.prepare("INSERT INTO class_members (code,token,name,age,stage) VALUES (?,?,?,?,?)").bind(r.code, token, r.name.trim(), 0, "birth").run();
      return json({ token });
    }
    if (path === "/api/class/progress" && req.method === "POST") {
      const r = await body(req);
      if (!r || !/^\d{6}$/.test(r.code) || typeof r.token !== "string" || !Number.isInteger(r.age) || r.age < 0 || r.age > 130 || !["birth", "child", "adult", "older", "ended"].includes(r.stage)) return json({ error: "Invalid progress" }, 400);
      const result = await db.prepare("UPDATE class_members SET age=?,stage=? WHERE code=? AND token=?").bind(r.age, r.stage, r.code, r.token).run();
      return result.meta.changes ? json({ ok: true }) : json({ error: "Member not found" }, 404);
    }
    if (path === "/api/class/members" && req.method === "GET") {
      const code = url.searchParams.get("code");
      if (!/^\d{6}$/.test(code || "")) return json({ error: "Invalid code" }, 400);
      const room = await db.prepare("SELECT code FROM classes WHERE code=?").bind(code).first();
      if (!room) return json({ error: "Class not found" }, 404);
      const rows = await db.prepare("SELECT name,age,stage FROM class_members WHERE code=? ORDER BY rowid").bind(code).all();
      return json({ members: rows.results });
    }
    if (path === "/api/feedback" && req.method === "POST") {
      const r = await body(req, 8192);
      if (!r || !["bug", "idea", "other"].includes(r.type) || typeof r.content !== "string" || !r.content.trim() || r.content.length > 4e3) return json({ error: "Invalid feedback" }, 400);
      await db.prepare("INSERT INTO feedback (id,ts,type,content) VALUES (?,?,?,?)").bind(crypto.randomUUID(), Date.now(), r.type, r.content.trim()).run();
      return json({ ok: true });
    }
    if (path === "/api/cheer" && req.method === "POST") {
      const r = await body(req);
      if (!r || r.season !== "season1" || !/^\d$/.test(r.resident)) return json({ error: "Invalid resident" }, 400);
      const row = await db.prepare("INSERT INTO cheers (season,resident,count) VALUES (?,?,1) ON CONFLICT(season,resident) DO UPDATE SET count=count+1 RETURNING count").bind(r.season, r.resident).first();
      return json(row);
    }
    if (path === "/api/cheer" && req.method === "GET") {
      const rows = await db.prepare("SELECT resident,count FROM cheers WHERE season=?").bind("season1").all();
      return json({ counts: rows.results });
    }
    if (req.method === "GET" && path === "/api/health") return json({ ok: true });
    if (path === "/api/move" && req.method === "POST") {
      const data = await body(req, 14e5);
      if (!data || typeof data !== "object" || Array.isArray(data)) return json({ error: "Invalid transfer" }, 400);
      const code = crypto.randomUUID(), expires = Date.now() + 3 * 864e5;
      await db.prepare("INSERT INTO moves (code,expires,data) VALUES (?,?,?)").bind(code, expires, JSON.stringify(data)).run();
      return json({ code, expires });
    }
    const moveMatch = path.match(/^\/api\/move\/([a-f0-9-]{36})$/);
    if (moveMatch && req.method === "GET") {
      const row = await db.prepare("DELETE FROM moves WHERE code=? AND expires>? RETURNING data").bind(moveMatch[1], Date.now()).first();
      return row ? json(JSON.parse(row.data)) : json({ error: "Not found or expired" }, 404);
    }
    const keepMatch = path.match(/^\/api\/keep\/([a-f0-9-]{36})$/);
    if (keepMatch && req.method === "GET") {
      const row = await db.prepare("SELECT data FROM keeps WHERE code=?").bind(keepMatch[1]).first();
      return json(row ? JSON.parse(row.data) : { lives: [] });
    }
    if (keepMatch && req.method === "POST") {
      const r = await body(req, 16 * 1024 * 1024);
      if (!r || !Array.isArray(r.lives) || r.lives.length > 60 || !r.lives.every((x) => x && typeof x.id === "string")) return json({ error: "Invalid archive" }, 400);
      await db.prepare("INSERT INTO keeps (code,data) VALUES (?,?) ON CONFLICT(code) DO UPDATE SET data=excluded.data").bind(keepMatch[1], JSON.stringify({ lives: r.lives })).run();
      return json({ ok: true });
    }
    if (path === "/api/memown" && req.method === "POST") {
      const r = await body(req);
      if (!r || typeof r.id !== "string" || typeof r.token !== "string") return json({ error: "Invalid ownership" }, 400);
      const result = await db.prepare("DELETE FROM lives WHERE id=? AND owner_hash=?").bind(r.id, await digest(r.token)).run();
      return json({ deleted: !!(result.meta && result.meta.changes) });
    }
    if (path === "/api/sky" && req.method === "POST") {
      const r = await body(req);
      if (!r || typeof r.text !== "string" || !r.text.trim() || r.text.length > 100) return json({ error: "Invalid wish" }, 400);
      const id = Date.now();
      await db.prepare("INSERT INTO sky (ts,text) VALUES (?,?)").bind(id, mask(r.text.trim())).run();
      return json({ ok: true, id });
    }
    if (path === "/api/sky" && req.method === "GET") {
      const rows = await db.prepare("SELECT ts,text FROM sky ORDER BY ts DESC LIMIT 30").all();
      return json({ lights: rows.results.map((row) => ({ ...row, id: row.ts })) });
    }
    if (path === "/api/village/random" && req.method === "GET") {
      const row = await db.prepare("SELECT code FROM villages ORDER BY RANDOM() LIMIT 1").first();
      return row ? json(row) : json({ error: "Not found" }, 404);
    }
    const villageMatch = path.match(/^\/api\/village\/([a-f0-9-]{36})$/);
    if (villageMatch && req.method === "GET") {
      const row = await db.prepare("SELECT data FROM villages WHERE code=?").bind(villageMatch[1]).first();
      return row ? json(JSON.parse(row.data)) : json({ error: "Not found" }, 404);
    }
    if (villageMatch && req.method === "POST") {
      const r = await body(req, 16 * 1024 * 1024);
      if (!r || typeof r.token !== "string" || !/^[a-f0-9-]{36}$/.test(r.token) || !Array.isArray(r.lives) || r.lives.length > 12 || !r.lives.every(valid) || !r.positions || typeof r.positions !== "object" || !["tree", "lamp", "well"].includes(r.decor)) return json({ error: "Invalid village" }, 400);
      const hash = await digest(r.token), old = await db.prepare("SELECT token_hash FROM villages WHERE code=?").bind(villageMatch[1]).first();
      if (old && old.token_hash !== hash) return json({ error: "Forbidden" }, 403);
      const data = JSON.stringify({ lives: r.lives, positions: r.positions, decor: r.decor });
      await db.prepare("INSERT INTO villages (code,token_hash,data) VALUES (?,?,?) ON CONFLICT(code) DO UPDATE SET data=excluded.data WHERE villages.token_hash=excluded.token_hash").bind(villageMatch[1], hash, data).run();
      return json({ ok: true });
    }
    if (req.method === "GET" && path === "/api/stats") {
      const rows = (await db.prepare("SELECT data FROM lives").all()).results.map((r) => JSON.parse(r.data));
      const countries = {};
      let sum = 0, n = 0;
      for (const r of rows) {
        if (r.countryName) countries[r.countryName] = (countries[r.countryName] || 0) + 1;
        if (Number.isFinite(r.deathAge)) {
          sum += r.deathAge;
          n++;
        }
      }
      return json({ total: rows.length, averageAge: n ? sum / n : null, countries });
    }
    if (req.method === "POST" && (path === "/api/gifts" || path === "/api/inv")) {
      const r = await body(req);
      if (!r || typeof r.fromName !== "string" || r.fromName.length > 40 || typeof r.toName !== "string" || r.toName.length > 40 || typeof r.message !== "string" || r.message.length > 300 || !r.lifeId && (!r.life || typeof r.life !== "object" || Array.isArray(r.life))) return json({ error: "Invalid gift" }, 400);
      let life = r.life;
      if (!life && r.lifeId) {
        const row = await db.prepare("SELECT * FROM lives WHERE id=?").bind(r.lifeId).first();
        if (!row) return json({ error: "Life not found" }, 404);
        life = unpack(row);
      }
      const code = crypto.randomUUID(), kind = path.endsWith("/inv") ? "inv" : "gift";
      await db.prepare("INSERT INTO gifts (code,kind,from_name,to_name,message,life) VALUES (?,?,?,?,?,?)").bind(code, kind, mask(r.fromName), mask(r.toName), mask(r.message), JSON.stringify(life)).run();
      return json({ code });
    }
    const giftMatch = path.match(/^\/api\/(gifts|inv)\/([^/]+)(?:\/(claim|done))?$/);
    if (giftMatch) {
      const kind = giftMatch[1] === "inv" ? "inv" : "gift", code = decodeURIComponent(giftMatch[2]), action = giftMatch[3];
      const row = await db.prepare("SELECT * FROM gifts WHERE code=? AND kind=?").bind(code, kind).first();
      if (!row) return json({ error: "Not found" }, 404);
      if (req.method === "GET" && !action) return json({ code, kind, fromName: row.from_name, toName: row.to_name, message: row.message, life: JSON.parse(row.life), claimed: !!row.claimed, done: !!row.done });
      if (req.method === "POST" && (kind === "gift" && action === "claim" || kind === "inv" && action === "done")) {
        const field = action === "claim" ? "claimed" : "done";
        await db.prepare("UPDATE gifts SET " + field + "=1 WHERE code=?").bind(code).run();
        return json({ ok: true });
      }
    }
    const homeMatch = path.match(/^\/api\/home\/([a-f0-9-]{36})$/);
    if (homeMatch && req.method === "GET") {
      const row = await db.prepare("SELECT data FROM homes WHERE code=?").bind(homeMatch[1]).first();
      return row ? json(JSON.parse(row.data)) : json({ error: "Not found" }, 404);
    }
    if (homeMatch && req.method === "POST") {
      const r = await body(req, 16 * 1024 * 1024);
      if (!r || typeof r.token !== "string" || !/^[a-f0-9-]{36}$/.test(r.token) || typeof r.name !== "string" || r.name.length > 80 || !Array.isArray(r.lives) || r.lives.length > 60 || !r.lives.every(valid)) return json({ error: "Invalid home" }, 400);
      const hash = await digest(r.token), old = await db.prepare("SELECT token_hash FROM homes WHERE code=?").bind(homeMatch[1]).first();
      if (old && old.token_hash !== hash) return json({ error: "Forbidden" }, 403);
      const data = JSON.stringify({ name: mask(r.name), lives: r.lives });
      await db.prepare("INSERT INTO homes (code,token_hash,data) VALUES (?,?,?) ON CONFLICT(code) DO UPDATE SET data=excluded.data WHERE homes.token_hash=excluded.token_hash").bind(homeMatch[1], hash, data).run();
      return json({ ok: true });
    }
    if (req.method === "GET" && path === "/api/posts") {
      const limit = Math.min(60, Math.max(1, parseInt(url.searchParams.get("limit"), 10) || 20)), offset = Math.max(0, parseInt(url.searchParams.get("offset"), 10) || 0);
      const posts = (await db.prepare("SELECT id,ts,name,text FROM posts ORDER BY ts DESC LIMIT ? OFFSET ?").bind(limit, offset).all()).results;
      return json({ posts });
    }
    if (req.method === "POST" && path === "/api/posts") {
      const r = await body(req);
      if (!r || typeof r.text !== "string" || r.text.trim().length < 4 || r.text.trim().length > 300 || typeof r.name !== "string" || r.name.length > 40) return json({ error: "Invalid post" }, 400);
      const id = crypto.randomUUID(), token = crypto.randomUUID(), ts = Date.now();
      await db.prepare("INSERT INTO posts (id,token,ts,name,text) VALUES (?,?,?,?,?)").bind(id, await digest(token), ts, mask(r.name), mask(r.text.trim())).run();
      return json({ id, token, ts });
    }
    if (req.method === "DELETE" && path.startsWith("/api/posts/")) {
      const r = await body(req), id = decodeURIComponent(path.slice(11));
      if (!r || typeof r.token !== "string") return json({ error: "Invalid token" }, 400);
      const result = await db.prepare("DELETE FROM posts WHERE id=? AND token=?").bind(id, await digest(r.token)).run();
      return json({ deleted: !!(result.meta && result.meta.changes) });
    }
    if (req.method === "POST" && path === "/api/vote") {
      const r = await body(req);
      if (!r || !["weighty", "ordinary"].includes(r.choice)) return json({ error: "Invalid vote" }, 400);
      await db.prepare("INSERT INTO votes (choice,count) VALUES (?,1) ON CONFLICT(choice) DO UPDATE SET count=count+1").bind(r.choice).run();
      return json({ ok: true });
    }
    if (req.method === "GET" && path === "/api/lives/random") {
      const row = await db.prepare("SELECT * FROM lives ORDER BY RANDOM() LIMIT 1").first();
      return json({ life: row ? unpack(row) : null });
    }
    if (req.method === "GET" && path === "/api/lives") {
      const rows = (await db.prepare("SELECT * FROM lives ORDER BY ts DESC").all()).results.map(unpack);
      const country = url.searchParams.get("country"), grain = url.searchParams.get("grain");
      const filtered = rows.filter((r) => (!country || r.countryName === country || r.countryId === country) && (!grain || r.grain && r.grain.name === grain));
      const limit = Math.max(0, Math.min(60, parseInt(url.searchParams.get("limit") || "60", 10) || 0)), offset = Math.max(0, parseInt(url.searchParams.get("offset") || "0", 10) || 0);
      return json({ lives: filtered.slice(offset, offset + limit) });
    }
    if (req.method === "POST" && path === "/api/lives") {
      const r = await body(req);
      if (!valid(r)) return json({ error: "Invalid life" }, 400);
      const id = crypto.randomUUID(), token = crypto.randomUUID(), ts = Date.now();
      delete r.messages;
      delete r.id;
      delete r.ts;
      delete r.candles;
      await db.prepare("INSERT INTO lives (id,ts,data,candles,messages,owner_hash) VALUES (?,?,?,0,?,?)").bind(id, ts, JSON.stringify(r), "[]", await digest(token)).run();
      return json({ id, token });
    }
    const match = path.match(/^\/api\/lives\/([^/]+)\/(candle|messages)$/);
    if (req.method === "POST" && match) {
      const id = decodeURIComponent(match[1]);
      const row = await db.prepare("SELECT * FROM lives WHERE id=?").bind(id).first();
      if (!row) return json({ error: "Not found" }, 404);
      if (match[2] === "candle") {
        const guard = await digest(ip + ":" + id + ":" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
        const ins = await db.prepare("INSERT OR IGNORE INTO candle_guards (guard) VALUES (?)").bind(guard).run();
        if (ins.meta && ins.meta.changes > 0) await db.prepare("UPDATE lives SET candles=candles+1 WHERE id=?").bind(id).run();
        const updated2 = await db.prepare("SELECT candles FROM lives WHERE id=?").bind(id).first();
        return json({ candles: updated2.candles });
      }
      const r = await body(req);
      if (!r || typeof r.text !== "string" || !r.text.trim() || r.text.length > 120) return json({ error: "Invalid message" }, 400);
      const key = "message:" + ip + ":" + Math.floor(Date.now() / 6e4);
      const rate = await db.prepare("INSERT INTO rate_limits (key,count) VALUES (?,1) ON CONFLICT(key) DO UPDATE SET count=count+1 RETURNING count").bind(key).first();
      if (rate.count > 5) return json({ error: "Rate limit exceeded" }, 429);
      const message = { text: mask(r.text), ts: Date.now() };
      await db.prepare("UPDATE lives SET messages=json_insert(messages, ?, json(?)) WHERE id=?").bind("$[#]", JSON.stringify(message), id).run();
      const updated = await db.prepare("SELECT messages FROM lives WHERE id=?").bind(id).first();
      return json({ message, messages: JSON.parse(updated.messages) });
    }
    return json({ error: "Not found" }, 404);
  } catch (e) {
    if (e.message === "Body too large") return json({ error: e.message }, 413);
    if (e.message === "Invalid JSON") return json({ error: e.message }, 400);
    return json({ error: "Server error" }, 500);
  }
} };
export {
  worker_default as default
};
