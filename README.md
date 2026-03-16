# VM Configurator (Hyper-V + Proxmox)

Full-stack sample app with:
- Spring Boot backend (JPA + PostgreSQL)
- React frontend
- PostgreSQL database
- Docker Compose orchestration

## API Endpoints
- GET /api/hyperv
- POST /api/hyperv
- GET /api/proxmox
- POST /api/proxmox

## Hyper-V fields stored
- name
- generation
- memoryMB
- dynamicMemory
- minMemoryMB
- maxMemoryMB
- cpuCount
- networkSwitch
- vhdPath
- vhdSizeGB
- vmPath
- checkpointType

## Proxmox fields stored
- nodeName
- vmName
- vmId
- cores
- memoryMB
- storage
- diskGB
- osType
- isoImage
- networkModel
- networkBridge
- agentEnabled

## Run using Docker Compose

1. Build and start containers:
   ```bash
   docker compose up --build
   ```
2. React app: http://localhost:3000
3. Spring Boot API: http://localhost:8080/api
4. Postgres: localhost:5432 (db=vmconfig user=vmuser pass=vmpass)

## Local development

### Backend
- `cd backend`
- `mvn spring-boot:run`

### Frontend
- `cd frontend`
- `npm install`
- `npm start`

