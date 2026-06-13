const fs = require("fs");

const cars = [];

const brands = {
  Toyota: [
    "Supra MK4",
    "GR Supra",
    "GR86",
    "GR Yaris",
    "Celica GT-Four",
    "MR2 Turbo",
    "Chaser JZX100",
    "Corolla GR"
  ],
  Nissan: [
    "Skyline GT-R R32",
    "Skyline GT-R R33",
    "Skyline GT-R R34",
    "GT-R R35",
    "350Z",
    "370Z Nismo",
    "400Z",
    "Silvia S15"
  ],
  Honda: [
    "NSX",
    "Integra Type R",
    "Civic Type R EK9",
    "Civic Type R FK8",
    "Civic Type R FL5",
    "S2000"
  ],
  Mazda: [
    "RX-7 FC",
    "RX-7 FD",
    "RX-8",
    "MX-5 NA",
    "MX-5 ND"
  ],
  Subaru: [
    "WRX STI",
    "Impreza WRX STI",
    "BRZ"
  ],
  Mitsubishi: [
    "Lancer Evolution VI",
    "Lancer Evolution IX",
    "Lancer Evolution X",
    "3000GT VR4"
  ],
  BMW: [
    "M2 Competition",
    "M3 E46",
    "M3 G80",
    "M4 CSL",
    "M5 E39",
    "M5 CS",
    "M6 F13"
  ],
  Audi: [
    "RS3",
    "RS4 Avant",
    "RS6 Avant",
    "R8 V10"
  ],
  Porsche: [
    "911 Turbo S",
    "911 GT3 RS",
    "918 Spyder",
    "Cayman GT4 RS"
  ],
  Ford: [
    "Mustang GT",
    "Mustang Dark Horse",
    "Shelby GT500",
    "Focus RS",
    "F-150 Raptor",
    "F-150 Raptor R"
  ],
  Chevrolet: [
    "Corvette C8",
    "Corvette Z06",
    "Camaro SS",
    "Camaro ZL1"
  ],
  Dodge: [
    "Charger Hellcat",
    "Challenger Hellcat",
    "Challenger Redeye",
    "RAM 1500 TRX",
    "Dakota Sport"
  ],
  Ferrari: [
    "F40",
    "F50",
    "458 Italia",
    "488 Pista",
    "F8 Tributo",
    "SF90 Stradale",
    "LaFerrari"
  ],
  Lamborghini: [
    "Diablo SV",
    "Murcielago",
    "Gallardo",
    "Huracan",
    "Huracan STO",
    "Aventador SVJ",
    "Revuelto"
  ],
  McLaren: [
    "570S",
    "720S",
    "765LT",
    "P1",
    "Senna"
  ],
  Bugatti: [
    "Veyron",
    "Chiron",
    "Chiron Super Sport",
    "Bolide"
  ],
  Koenigsegg: [
    "Agera RS",
    "Regera",
    "Jesko"
  ]
};

const countries = {
  Toyota: "Japan",
  Nissan: "Japan",
  Honda: "Japan",
  Mazda: "Japan",
  Subaru: "Japan",
  Mitsubishi: "Japan",
  BMW: "Germany",
  Audi: "Germany",
  Porsche: "Germany",
  Ford: "United States",
  Chevrolet: "United States",
  Dodge: "United States",
  Ferrari: "Italy",
  Lamborghini: "Italy",
  McLaren: "United Kingdom",
  Bugatti: "France",
  Koenigsegg: "Sweden"
};

const categories = [
  "jdm",
  "sports",
  "muscle",
  "european",
  "pickup",
  "sedan",
  "hatchback",
  "suv"
];

function randomId() {
  return Math.random().toString(36).substring(2, 11);
}

let count = 0;

while (cars.length < 300) {
  for (const [brand, models] of Object.entries(brands)) {
    for (const model of models) {

      if (cars.length >= 300) break;

      count++;

      cars.push({
        id: randomId(),
        brand,
        model:
          cars.length < 150
            ? model
            : `${model} Edition ${(count % 5) + 1}`,
        year: 1990 + (count % 35),
        horsepower: 250 + (count * 11) % 1200,
        torque: 220 + (count * 9) % 1000,
        engine: "Performance Engine",
        traction: ["RWD", "AWD", "FWD", "4WD"][count % 4],
        transmission: count % 2 ? "Manual" : "Automatic",
        consumption: `${(7 + (count % 8)).toFixed(1)} L/100km`,
        category: categories[count % categories.length],
        country: countries[brand],
        image: "",
        rating: 0,
        status: []
      });
    }
  }
}

const exportData = {
  version: "1.0.0",
  exportDate: new Date().toISOString(),
  cars,
  achievements: []
};

fs.writeFileSync(
  "AutoDex_300_Cars.json",
  JSON.stringify(exportData, null, 2),
  "utf8"
);

console.log("Archivo generado: AutoDex_300_Cars.json");
console.log(`Autos: ${cars.length}`);