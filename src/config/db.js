import { PrismaClient } from "@prisma/client";
// const {PrismaClient} = require('@prisma/client')

const prisma = new PrismaClient({
  //to get better logs from development and production
  log:
    process.env.NODE_ENV === "development"
      ? ["error", "query", "warn"]
      : ["error"],
});

const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log("databse connected successfuly via prisma");
  } catch (error) {
    console.log(`connection failed ${error.message}`);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  await prisma.$disconnect();
};

export { prisma, connectDB, disconnectDB };