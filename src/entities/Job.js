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
    userId: { type: "int", nullable: false },
    status: { type: "varchar", nullable: false },
    url: { type: "varchar", nullable: true },

    createdAt: {
      type: "timestamp",
      createDate: true,
    },
  },
  relations: {
    user: {
      target: "User",
      type: "many-to-one",
      joinColumn: {
        name: "userId",
        referencedColumnName: "id",
      },
      onDelete: "CASCADE",
    },
  },
});
