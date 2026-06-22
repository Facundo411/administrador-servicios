import { envConfig } from "./config/env.config.js";
import ServiceManager from "./managers/ServiceManager.js";

console.log("Aplicación iniciada");
console.log(envConfig);

const manager = new ServiceManager();

manager.addService({
    name: "Corte de pelo",
    description: "Corte clásico",
    duration: 30,
    price: 5000,
    category: "Peluquería",
    available: true
});

manager.addService({
    name: "Barba",
    description: "Perfilado de barba",
    duration: 20,
    price: 3000,
    category: "Peluquería",
    available: true
});

console.log("Todos:");
console.log(manager.getServices());

console.log("Por ID:");
console.log(manager.getServiceById(1));

console.log("Actualizar:");
manager.updateService(1, {
    price: 6000
});
console.log(manager.getServiceById(1));

console.log("Eliminar:");
manager.deleteService(2);

console.log(manager.getServices());

console.log(manager.getServices());