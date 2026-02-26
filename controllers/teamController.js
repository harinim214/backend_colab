import Team from "../models/Team.js";
import User from "../models/User.js";
import File from "../models/File.js";
import Activity from "../models/Activity.js";

/* =========================
   CREATE TEAM
========================= */
export const createTeam = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Team name cannot be empty"
      });
    }

    const team = await Team.create({
      name,
      createdBy: req.user.id,
      members: [
        {
          user: req.user.id,
          role: "TEAM_LEAD"
        }
      ]
    });

    res.status(201).json({
      success: true,
      message: "Team created successfully",
      team
    });

  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};


/* =========================
   GET MY TEAMS
========================= */
export const getTeams = async (req, res) => {
  try {
    const teams = await Team.find({
      "members.user": req.user.id
    }).populate("members.user", "name email");

    res.json({
      success: true,
      teams
    });

  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};


/* =========================
   GET SINGLE TEAM
========================= */
export const getTeam = async (req, res) => {
  try {
    const team = await Team.findById(req.params.teamId)
      .populate("members.user", "name email");

    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found"
      });
    }

    const member = team.members.find(
      m => m.user._id.toString() === req.user.id
    );

    if (!member) {
      return res.status(403).json({
        success: false,
        message: "Not authorized"
      });
    }

    res.json({
      success: true,
      team,
      myRole: member.role
    });

  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};


/* =========================
   TEAM ANALYTICS (NEW)
========================= */
export const getTeamAnalytics = async (req, res) => {
  try {
    const { teamId } = req.params;

    const team = await Team.findById(teamId)
      .populate("members.user", "name email");

    if (!team)
      return res.status(404).json({
        success: false,
        message: "Team not found"
      });

    const isMember = team.members.find(
      m => m.user._id.toString() === req.user.id
    );

    if (!isMember)
      return res.status(403).json({
        success: false,
        message: "Not authorized"
      });

    const totalMembers = team.members.length;

    const totalFiles = await File.countDocuments({
      teamId: teamId
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const filesToday = await File.countDocuments({
      teamId: teamId,
      createdAt: { $gte: today }
    });

    const totalActivities = await Activity.countDocuments({
      team: teamId
    });

    const lead = team.members.find(
      m => m.role === "TEAM_LEAD"
    );

    res.json({
      success: true,
      analytics: {
        totalMembers,
        totalFiles,
        filesToday,
        totalActivities,
        teamLead: lead?.user?.name || "N/A"
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


/* =========================
   INVITE MEMBER
========================= */
export const inviteMember = async (req, res) => {
  try {
    const { email } = req.body;

    const team = await Team.findById(req.params.teamId);
    if (!team)
      return res.status(404).json({ success: false, message: "Team not found" });

    const isLead = team.members.find(
      m => m.user.toString() === req.user.id && m.role === "TEAM_LEAD"
    );

    if (!isLead)
      return res.status(403).json({
        success: false,
        message: "Only team lead can invite members"
      });

    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ success: false, message: "User not found" });

    const alreadyMember = team.members.find(
      m => m.user.toString() === user._id.toString()
    );

    if (alreadyMember)
      return res.status(400).json({
        success: false,
        message: "User already in team"
      });

    team.members.push({
      user: user._id,
      role: "TEAM_MEMBER"
    });

    await team.save();

    res.json({
      success: true,
      message: "Member added successfully"
    });

  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};


/* =========================
   REMOVE MEMBER
========================= */
export const removeMember = async (req, res) => {
  try {
    const team = await Team.findById(req.params.teamId);
    if (!team)
      return res.status(404).json({ success: false, message: "Team not found" });

    const isLead = team.members.find(
      m => m.user.toString() === req.user.id && m.role === "TEAM_LEAD"
    );

    if (!isLead)
      return res.status(403).json({
        success: false,
        message: "Only team lead can remove members"
      });

    team.members = team.members.filter(
      m => m.user.toString() !== req.params.userId
    );

    await team.save();

    res.json({
      success: true,
      message: "Member removed successfully"
    });

  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};


/* =========================
   DELETE TEAM
========================= */
export const deleteTeam = async (req, res) => {
  try {
    const team = await Team.findById(req.params.teamId);
    if (!team)
      return res.status(404).json({ success: false, message: "Team not found" });

    if (team.createdBy.toString() !== req.user.id)
      return res.status(403).json({
        success: false,
        message: "Only creator can delete team"
      });

    await team.deleteOne();

    res.json({
      success: true,
      message: "Team deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};