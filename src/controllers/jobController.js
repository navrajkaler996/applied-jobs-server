const AppDataSource = require("../data-source");
const Job = require("../entities/Job");

const jobRepository = AppDataSource.getRepository(Job);

exports.saveJob = async (req, res) => {
  try {
    const { company, title, location, status, url, userId } = req.body;

    const trimmedUrl = url?.split("?")[0];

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
      status: "applied",
      url: trimmedUrl,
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

exports.getJobsByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const jobs = await jobRepository.find({
      where: { userId },
      order: { createdAt: "DESC" },
    });

    return res.status(200).json(jobs);
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
