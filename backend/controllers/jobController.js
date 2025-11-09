const Job = require('../models/Job');

exports.createJob = async (req, res) => {
  try {
    const { title, company, location, description, salary } = req.body;
    const job = await Job.create({ title, company, location, description, salary, createdBy: req.user._id });
    res.status(201).json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().populate('createdBy', 'name email').sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('createdBy', 'name email');
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.applyJob = async (req, res) => {
  try {
    const { resumeLink } = req.body;
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    if (job.applicants.some(a => a.user.toString() === req.user._id.toString())) {
      return res.status(400).json({ message: 'Already applied' });
    }

    job.applicants.push({ user: req.user._id, resumeLink });
    await job.save();
    res.json({ message: 'Applied successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
