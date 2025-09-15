import { Sequelize } from "sequelize";

export const db = new Sequelize(process.env.DB_NAME, process.env.DB_USER, "", {
  host: process.env.DB_HOST,
  dialect: "mysql",
  logging: false,
  define: {
    timestamps: false,
  }
});

try {
  await db.authenticate();
  console.log("database connected🥳");
} catch (error) {
  console.log("faild connected to database", error);
}
