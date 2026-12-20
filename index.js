// THIS
// 1
const hero = {
  name: "Link"
};

function sayName() {
  console.log("Hero:", this.name);
}

sayName.call(hero);

// 2
const player = {
  nickname: "Shadow"
};

function introduce(level, rank) {
  console.log(`${this.nickname} — level ${level}, rank ${rank}`);
}

introduce.call(player, 27, 'Gold');

// 3
const calc = {
  name: "calc1"
};

function sum(a, b, c) {
  console.log(`${this.name} result =`, a + b + c);
}

const nums = [4, 2, 10];

sum.call(calc, ...nums);

// 4
const robot = {
  id: "RX-77",
  start() {
    console.log("Robot", this.id, "started");
  }
};

const startFn = robot.start;

const correctStart = startFn.bind(robot);

correctStart();

// 5
const shop = {
  title: "GigaShop",
  price: 100,
  showPrice() {
    console.log(this.title + " price:", this.price);
  }
};

function applyDiscount(percent) {
  this.price = this.price - this.price * (percent / 100);
}

const discountFn = applyDiscount;

discountFn.call(shop, 20);

shop.showPrice();



// CLASSES
// 1

class Vehicle {
  #maxSpeed;
  
  constructor({ brand, model, year, speed = 0, maxSpeed = 200, type = 'car' }) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.speed = speed;
    this.#maxSpeed = maxSpeed;
    this.type = type;
    Vehicle.vehicleTypes[type] = (Vehicle.vehicleTypes[type] ?? 0) + 1;
  }

  accelerate(value) {
    const resultSpeed = this.speed + value;

    if (resultSpeed > this.#maxSpeed) {
      console.warn('You reach speed limit. Speed is not changed.');
      return;
    }

    this.speed = resultSpeed;
  }

  brake(value) {
    const resultSpeed = this.speed - value;

    this.speed = resultSpeed >= 0 ? resultSpeed : 0;
  }

  showInfo() {
    console.log(`${this.brand} ${this.model} (${this.year}), speed: ${this.speed} km/h`);
  }

  static vehicleTypes = {};

  static getVehicleCount(type) {
    return Vehicle.vehicleTypes[type] ?? 0;
  }

  get vehicleAge() {
    return 2026 - this.year;
  }

  set productionYear(newYear) {
    if (!Number(newYear) || newYear > 2026) {
      console.warn('Entered value must be number and less than 2026. Production year stay not updated.')
      return;
    };

    this.year = newYear;
  }
}

// // CAR 1
// const car1 = new Vehicle({ brand: 'BMW', model: 'X7', year: 2019, maxSpeed: 210 });
// console.log('Car1 speed - ' + car1.speed);

// car1.accelerate(100);
// console.log('Accelerate speed - ' + car1.speed);

// car1.accelerate(150);
// console.log('Accelerate speed - ' + car1.speed);

// car1.brake(50);
// console.log('Brake speed - ' + car1.speed);

// car1.showInfo();

// // CAR 2
// const car2 = new Vehicle({ brand: 'Toyota', model: 'Tacoma', year: 2000, speed: 40, maxSpeed: 170, type: 'truck' });
// console.log('Car2 speed - ' + car2.speed);

// car2.accelerate(120);
// console.log('Accelerate speed - ' + car2.speed);

// car2.brake(70);
// console.log('Brake speed - ' + car2.speed);

// car2.showInfo();

// // console.log(car2.#maxSpeed);
// // car2.#maxSpeed = 500;

// // CAR 3
const car3 = new Vehicle({ brand: 'Toyota', model: 'Corolla', year: 2000, maxSpeed: 150 });
console.log(Vehicle.getVehicleCount('car'));

console.log(car3.vehicleAge);
car3.productionYear = 2015;
console.log(car3.vehicleAge);





// Завдання 5. Наслідування: клас Car
// Створіть клас Car, який наслідується від Vehicle.

// Додайте властивості:
// fuelType — тип пального;
// numberOfDoors — кількість дверей.
// Використайте super() для виклику конструктора батьківського класу.
// Перевизначте метод showInfo(), щоб він додатково виводив інформацію про тип пального та кількість дверей. Використайте реалізацію батьківського методу через super.
// Створіть метод honk(), який виводить повідомлення про звуковий сигнал автомобіля.
// Створіть декілька автомобілів та перевірте роботу методів.