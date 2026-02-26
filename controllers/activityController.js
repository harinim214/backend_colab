import Activity from "../models/Activity.js";

export const getActivity = async (req, res) => {
  const logs = await Activity.find({ team: req.params.teamId })
    .populate("user")
    .sort({ createdAt: -1 });

  res.json(logs);
};
