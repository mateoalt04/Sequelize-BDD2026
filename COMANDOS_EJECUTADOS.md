# Comandos ejecutados

## Preparación / Inicio del proyecto

### Con Docker
```bash
docker compose up --build
```

### Dentro del contenedor `backend`
```bash
docker compose exec backend npx sequelize-cli db:migrate
docker compose exec backend npx sequelize-cli db:seed:all
```

## Comandos de desarrollo local
```bash
npm install
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
npm run dev
```

## Comandos de control del proyecto
```bash
git push -u origin pgadminAdd
```

## Comando adicional para agregar pgAdmin al `docker-compose.yml`
```yaml
pgadmin:
  image: dpage/pgadmin4
  environment:
    PGADMIN_DEFAULT_EMAIL: admin@admin.com
    PGADMIN_DEFAULT_PASSWORD: admin
  ports:
    - "5050:80"
```

## Notas
- El proyecto usa PostgreSQL y el backend en Node.js/Express.
- Para ver la base de datos en navegador, se puede acceder a `http://localhost:5050` después de agregar y levantar el servicio `pgadmin`.
