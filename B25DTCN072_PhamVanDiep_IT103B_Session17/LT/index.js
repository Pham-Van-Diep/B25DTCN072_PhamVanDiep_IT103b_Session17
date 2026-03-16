//1. Thao tac them du lieu len localStorage
window.localStorage.setItem("userName", `Nguyen Van B`);
window.localStorage.setItem("age", 20);
window.localStorage.setItem("isMarried", true);

const users = [
  {
    id: 1,
    name: "Le Van A",
    isMarried: true,
  },
  {
    id: 2,
    name: "Le Van B",
    isMarried: false,
  },
];

//Du lieu co kieu object, array, khi luu len localStorage se khong duoc hieu boi vi du lieu tren local phai co dang JSON

//Cach chuyen doi du lieu tu dang js sang json
console.log(JSON.stringify(users));

localStorage.setItem("users", JSON.stringify(users));

//2. Thao tac doc du lieu
console.log("userName", localStorage.getItem("userName"));
console.log("age: ", localStorage.getItem("age"));
console.log("age: ", localStorage.getItem("ages"));

console.log(`user da chuyen doi:`, JSON.parse(localStorage.getItem("users")));

//3.Thao tac xoa 1 ket khoi localStorage
localStorage.removeItem("age");
localStorage.removeItem("isMarried");

//4.Thao tac xoa tat car du lieu khoi local
localStorage.clear;
