class ServiceManager {
    constructor() {
        this.services = [];
        this.nextId = 1;
    }
    getServices() {
        return this.services;
    }
    getServiceById(id) {
        return this.services.find(service => service.id === id) || null;
    }
    addService(serviceData) {
        const {
            name,
            description,
            duration,
            price,
            category,
            available
        } = serviceData;

        if (
            !name ||
            !description ||
            duration === undefined ||
            price === undefined ||
            !category ||
            available === undefined
        ) {
            console.error("Faltan campos obligatorios");
            return null;
        }

        const newService = {
            id: this.nextId++,
            name,
            description,
            duration,
            price,
            category,
            available
        };

        this.services.push(newService);

        return newService

    }

    updateService(id, updateData){
        const service = this.getServiceById(id);

        if(!service){
            console.error("Servicio no encontrado");
            return null;
        }

        delete updateData.id;

        Object.assign(service,updateData);

        return service;
    }

    deleteService(id){
        const index = this.services.findIndex(
            service => service.id === id
        );

        if(index === -1){
            console.error("Servicio no encontrado");
            return null;
        }

        return this.services.splice(index, 1)[0];
    }
}

export default ServiceManager;