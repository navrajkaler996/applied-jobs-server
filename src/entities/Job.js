const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Job",
  tableName: "jobs",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    title: { type: "varchar" },
    company: { type: "varchar" },
    location: { type: "varchar", nullable: true },
    jobType: { type: "varchar", nullable: true },

    createdAt: {
      type: "timestamp",
      createDate: true,
    },
  },
});
