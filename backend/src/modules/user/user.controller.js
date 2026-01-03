import { User } from "./user.model.js";
import { getPaginationParams, getPaginationMetadata } from "../../utils/pagination.js";

export async function getUsers(req, res) {
  const { page, limit, skip } = getPaginationParams(req.query);

  const [users, totalItems] = await Promise.all([
    User.find().select("-password").skip(skip).limit(limit),
    User.countDocuments(),
  ]);

  const pagination = getPaginationMetadata(totalItems, page, limit);

  res.json({
    success: true,
    data: users,
    pagination,
  });
}
