## Docker process :

### docker volume create prismadb
### docker run -e POSTGRES_USER=u -e POSTGRES_PASSWORD=p -e POSTGRES_DB=prismadb -v prismadb:/var/lib/postgresql -d -p 5432:5432 postgres

## project start :

### git clone 
### cd prisma
### npm i 
### npx tsx src/index.ts
