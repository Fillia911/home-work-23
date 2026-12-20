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

sum.apply(calc, nums);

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
    if (typeof value !== "number" || !(value > 0)) {
      console.warn("Brake value must be a positive number.");
      return;
    }
    
    this.speed = Math.max(0, this.speed - value);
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
    if (!Number.isInteger(newYear) || newYear <= 0 || newYear > 2026) {
      console.warn("Year must be an integer from 1 to 2026. Production year not updated.");
      return;
    }
    
    this.year = newYear;
  }
}

// CAR 1
const vehicle1 = new Vehicle({ brand: 'BMW', model: 'X7', year: 2019, maxSpeed: 210 });
console.log('Vehicle1 speed - ' + vehicle1.speed);

vehicle1.accelerate(100);
console.log('Accelerate speed - ' + vehicle1.speed);

vehicle1.accelerate(150);
console.log('Accelerate speed - ' + vehicle1.speed);

vehicle1.brake(51);
console.log('Brake speed - ' + vehicle1.speed);

vehicle1.showInfo();

// CAR 2
const vehicle2 = new Vehicle({ brand: 'Toyota', model: 'Tacoma', year: 2000, speed: 40, maxSpeed: 170, type: 'truck' });
console.log('Vehicle2 speed - ' + vehicle2.speed);

vehicle2.accelerate(120);
console.log('Accelerate speed - ' + vehicle2.speed);

vehicle2.brake(70);
console.log('Brake speed - ' + vehicle2.speed);

vehicle2.showInfo();

// console.log(vehicle2.#maxSpeed);
// vehicle2.#maxSpeed = 500;

// CAR 3
const car3 = new Vehicle({ brand: 'Toyota', model: 'Corolla', year: 2000, maxSpeed: 150 });
console.log(Vehicle.getVehicleCount('car'));

console.log(car3.vehicleAge);
car3.productionYear = 2015;
console.log(car3.vehicleAge);

class Car extends Vehicle {
  constructor({ fuelType, numberOfDoors, ...vehicleData }) {
    super(vehicleData);
    this.fuelType = fuelType;
    this.numberOfDoors = numberOfDoors;
  }
  
  showInfo() {
    super.showInfo();
    console.log(`Fuel: ${this.fuelType}, doors: ${this.numberOfDoors}`);
  }
  
  honk() {
    console.log(`${this.brand} says: beep-beep???`);
  }
}

const car1 = new Car({ brand: 'Audi', model: 'A6', year: 1994, speed: 80, maxSpeed: 160, fuelType: 'diesel', numberOfDoors: 4 });
const car2 = new Car({ brand: 'Audi', model: 'A7', year: 2000, speed: 100, maxSpeed: 200, fuelType: 'diesel', numberOfDoors: 4 });

car1.showInfo();
car2.honk();

class ElectricCar extends Car {
  constructor({ batteryCapacity, batteryLevel, ...carData }) {
    super(carData);
    this.batteryCapacity = batteryCapacity;
    this.batteryLevel = batteryLevel;
  }
  
  chargeBattery(value) {
    if (!Number.isFinite(value) || value <= 0) {
      console.warn("Entered value must be a positive number. Battery level is not changed.");
      return;
    }
    
    this.batteryLevel = Math.min(100, this.batteryLevel + value);
  }
  
  showInfo() {
    super.showInfo();
    console.log(`Battery capacity: ${this.batteryCapacity}, Battery level: ${this.batteryLevel}%`);
  }
}

const elCar1 = new ElectricCar({ brand: 'Audi', model: 'Q6', year: 2026, speed: 0, maxSpeed: 230, fuelType: 'electro', numberOfDoors: 4, batteryCapacity: 89.9, batteryLevel: 56 });
const elCar2 = new ElectricCar({ brand: 'BMW', model: 'i4', year: 2022, speed: 0, maxSpeed: 150, fuelType: 'electro', numberOfDoors: 4, batteryCapacity: 74, batteryLevel: 90 });

elCar1.showInfo();
elCar1.honk();
elCar1.accelerate(50);
console.log('Accelerate speed - ' + elCar1.speed);

elCar2.showInfo();
elCar2.chargeBattery(8);
console.log(elCar2.batteryLevel);

class Motorcycle extends Vehicle {
  constructor({ hasSidecar, ...motoData }) {
    super(motoData);
    this.hasSidecar = hasSidecar;
  }
  
  accelerate(value) {
    console.log(`Motorcycle is accelerating!`);
    super.accelerate(value);
  }
  
  wheelie() {
    console.log('You performed a stunt');
  }
  
  showInfo() {
    super.showInfo();
    console.log(`Motorcycle ${this.brand} has sidecar? ${this.hasSidecar ? 'yes' : 'no'}`);
  }
}


const motorcycle1 = new Motorcycle({ brand: 'Honda', model: 'Monkey 125', year: 2020, speed: 60, maxSpeed: 170, type: 'motorcycle', hasSidecar: true });

console.log(motorcycle1);

motorcycle1.showInfo();
motorcycle1.accelerate(10);
console.log('Accelerate speed - ' + motorcycle1.speed);
motorcycle1.wheelie();
console.log(motorcycle1.vehicleAge);