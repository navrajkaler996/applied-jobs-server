const AppDataSource = require("../data-source");
const Job = require("../entities/Job");

const jobRepository = AppDataSource.getRepository(Job);

exports.saveJob = async (req, res) => {
  try {
    const { company, title, location, status, userId } = req.body;

    if (!company || !title) {
      return res.status(400).json({
        message: "Company and job title are required",
      });
    }

    const job = jobRepository.create({
      title,
      company,
      location,
      jobType: "full-time",
      userId,
    });

    const savedJob = await jobRepository.save(job);

    return res.status(201).json(savedJob);
  } catch (error) {
    console.error("Error saving job:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
