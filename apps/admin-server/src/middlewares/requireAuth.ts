import { RequestHandler } from "express";
import { getSession } from "@packages/auth/server";

export const requireAuth: RequestHandler = async (req, res, next) => {
  try {
    const session = await getSession(req.headers);

    if (!session) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    res.locals.user = session.user;
    res.locals.session = session.session;
    next();
  } catch (e) {
    next(e);
  }
};
