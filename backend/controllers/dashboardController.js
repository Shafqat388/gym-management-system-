const Member = require("../models/Member");
const Payment = require("../models/Payment");
const Attendance = require("../models/Attendance");

const getStats = async (req, res) => {
  try {
    const totalMembers = await Member.countDocuments();
    const activeMembers = await Member.countDocuments({ status: "active" });

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const monthlyPayments = await Payment.find({
      paymentDate: { $gte: startOfMonth, $lte: endOfMonth },
      status: "paid",
    });
    const monthlyRevenue = monthlyPayments.reduce((sum, p) => sum + p.amount, 0);

    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
    const todayAttendance = await Attendance.countDocuments({
      date: { $gte: startOfDay, $lte: endOfDay },
    });

    const in7Days = new Date();
    in7Days.setDate(in7Days.getDate() + 7);
    const expiringSoon = await Member.find({
      membershipEndDate: { $gte: now, $lte: in7Days },
      status: "active",
    }).populate("plan", "name price").select("name email phone membershipEndDate plan");

    res.json({
      totalMembers,
      activeMembers,
      inactiveMembers: totalMembers - activeMembers,
      monthlyRevenue,
      todayAttendance,
      expiringSoon,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStats };
