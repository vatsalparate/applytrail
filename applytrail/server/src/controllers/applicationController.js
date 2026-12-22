import mongoose from 'mongoose';
import { Application, STATUSES } from '../models/Application.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const SORTS = {
  updated: { updatedAt: -1 },
  company: { company: 1 },
  followUp: { followUpDate: 1, updatedAt: -1 },
};

// Every query is scoped by `user`, so one account can never read or change another's data.
const findOwned = async (req) => {
  const doc = await Application.findOne({ _id: req.params.id, user: req.user._id });
  if (!doc) throw new AppError('Application not found', 404);
  return doc;
};

export const listApplications = asyncHandler(async (req, res) => {
  const { status, search, sort } = req.query;
  const filter = { user: req.user._id };
  if (status) filter.status = status;
  if (search) {
    const rx = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ company: rx }, { role: rx }, { location: rx }];
  }
  const applications = await Application.find(filter).sort(SORTS[sort]);
  res.json({ count: applications.length, applications });
});

export const createApplication = asyncHandler(async (req, res) => {
  const data = { ...req.body, user: req.user._id };
  // Moving straight to "applied" should record today's date unless the user chose one.
  if (data.status && data.status !== 'wishlist' && data.appliedDate === undefined) data.appliedDate = new Date();
  const application = await Application.create(data);
  res.status(201).json({ application });
});

export const getApplication = asyncHandler(async (req, res) => {
  res.json({ application: await findOwned(req) });
});

export const updateApplication = asyncHandler(async (req, res) => {
  const application = await findOwned(req);
  application.set(req.body);
  await application.save();
  res.json({ application });
});

export const updateStatus = asyncHandler(async (req, res) => {
  const application = await findOwned(req);
  application.status = req.body.status;
  if (req.body.status === 'applied' && !application.appliedDate) application.appliedDate = new Date();
  await application.save();
  res.json({ application });
});

export const deleteApplication = asyncHandler(async (req, res) => {
  const application = await findOwned(req);
  await application.deleteOne();
  res.status(204).end();
});

// Interview rate = share of submitted applications that reached interview or offer.
export const getStats = asyncHandler(async (req, res) => {
  const userId = new mongoose.Types.ObjectId(req.user._id);
  const [grouped, followUpsDue] = await Promise.all([
    Application.aggregate([{ $match: { user: userId } }, { $group: { _id: '$status', count: { $sum: 1 } } }]),
    Application.countDocuments({
      user: userId,
      status: { $in: ['applied', 'interview'] },
      followUpDate: { $ne: null, $lte: new Date() },
    }),
  ]);

  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  grouped.forEach(({ _id, count }) => {
    byStatus[_id] = count;
  });

  const total = Object.values(byStatus).reduce((a, b) => a + b, 0);
  const submitted = total - byStatus.wishlist;
  const interviewRate = submitted === 0 ? 0 : Math.round(((byStatus.interview + byStatus.offer) / submitted) * 100);

  res.json({ total, submitted, byStatus, interviewRate, followUpsDue });
});
