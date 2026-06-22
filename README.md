# Administrador de Servicios

## Descripción

Aplicación desarrollada con Node.js para administrar servicios mediante operaciones CRUD.

## Instalación

```bash
npm install
```

## Ejecución

```bash
node src/app.js
```

## Variables de entorno

Archivo `.env`:

```env
PORT=8080
NODE_ENV=development
```

## Recurso Services

```js
{
  id,
  name,
  description,
  duration,
  price,
  category,
  available
}
```

## Métodos

### addService()

```js
manager.addService({...});
```

### getServices()

```js
manager.getServices();
```

### getServiceById()

```js
manager.getServiceById(1);
```

### updateService()

```js
manager.updateService(1, { price: 6000 });
```

### deleteService()

```js
manager.deleteService(2);
```