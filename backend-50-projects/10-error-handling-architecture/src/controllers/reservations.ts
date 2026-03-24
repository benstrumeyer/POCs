import { Request, Response } from "express";
import {
  createReservation,
  getReservationById,
  cancelReservation,
  listReservations,
} from "../services/reservationService";
import { ApiResponse, Reservation } from "../types";

const buildSuccess = <T>(data: T): ApiResponse<T> => ({
  data,
  error: null,
  meta: { timestamp: new Date().toISOString() },
});

export const create = async (req: Request, res: Response): Promise<void> => {
  const reservation = await createReservation(req.body);
  res.status(201).json(buildSuccess(reservation));
};

export const getById = async (req: Request, res: Response): Promise<void> => {
  const reservation = getReservationById(req.params.id);
  res.json(buildSuccess(reservation));
};

export const remove = async (req: Request, res: Response): Promise<void> => {
  const reservation = cancelReservation(req.params.id);
  res.json(buildSuccess(reservation));
};

export const list = async (_req: Request, res: Response): Promise<void> => {
  const all = listReservations();
  res.json(buildSuccess(all));
};
