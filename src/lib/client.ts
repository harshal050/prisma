// import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = "postgresql://u:p@localhost:5432/prismadb";

const adapter = new PrismaPg({connectionString})
const client = new PrismaClient({adapter});

export default client;