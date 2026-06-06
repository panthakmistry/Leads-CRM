const router = require("express").Router();
const Lead = require("../models/Lead");
const { protect } = require("../middleware/auth");

// CREATE LEAD
router.post("/", protect, async (req, res) => {
  const lead = new Lead(req.body);
  await lead.save();
  res.json(lead);
});

// GET ALL LEADS
router.get("/", protect, async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 });
  res.json(leads);
});

// UPDATE LEAD
router.put("/:id", protect, async (req, res) => {
  const updated = await Lead.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
});

// DELETE LEAD
router.delete("/:id", protect, async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ message: "Lead deleted" });
});

module.exports = router;