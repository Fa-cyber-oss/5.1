// 1. Foydalanuvchidan ma'lumotlarni prompt orqali so'rash
let userName = prompt("Ismingizni kiriting:");
let spaceId = prompt("Space ID'ingizni kiriting:");
let spacePassword = prompt("Space Password'ingizni kiriting:");

// 2. Ma'lumotlarni bitta object (obyekt) holatiga keltirish
let userData = {
    name: userName,
    id: spaceId,
    password: spacePassword
};

// 3. Natijani konsolga obyekt ko'rinishida chiqarish
console.log(userData);