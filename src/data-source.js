require("reflect-metadata");
const { DataSource } = require("typeorm");
const JobSchema = require("./entities/Job");

const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "navrajkaler",
  password: "",
  database: "applied_jobs_db",
  synchronize: true,
  logging: false,
  entities: [JobSchema],
});

module.exports = AppDataSource;
