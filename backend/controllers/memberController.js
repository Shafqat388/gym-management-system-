const Member = require("../models/Member");
const Plan = require("../models/Plan");

const getMembers = async (req, res) => {
  try {
    const { search, status } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
      ];
    }
    if (status) query.status = status;

    const members = await Member.find(query).populate("plan").sort({ createdAt: -1 });
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id).populate("plan");
    if (!member) return res.status(404).json({ message: "Member not found" });
    res.json(member);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createMember = async (req, res) => {
  try {
    const { plan: planId, membershipStartDate } = req.body;
    let membershipEndDate;

    if (planId) {
      const plan = await Plan.findById(planId);
      if (plan) {
        const start = membershipStartDate ? new Date(membershipStartDate) : new Date();
        const end = new Date(start);
        end.setMonth(end.getMonth() + plan.durationMonths);
        membershipEndDate = end;
      }
    }

    const member = await Member.create({ ...req.body, membershipEndDate });
    const populated = await member.populate("plan");
    res.status(201).json(populated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateMember = async (req, res) => {
  try {
    const { plan: planId, membershipStartDate } = req.body;
    let updateData = { ...req.body };

    if (planId) {
      const plan = await Plan.findById(planId);
      if (plan) {
        const start = membershipStartDate ? new Date(membershipStartDate) : new Date();
        const end = new Date(start);
        end.setMonth(end.getMonth() + plan.durationMonths);
        updateData.membershipEndDate = end;
      }
    }

    const member = await Member.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    }).populate("plan");

    if (!member) return res.status(404).json({ message: "Member not found" });
    res.json(member);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);
    if (!member) return res.status(404).json({ message: "Member not found" });
    res.json({ message: "Member removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMembers, getMemberById, createMember, updateMember, deleteMember };
