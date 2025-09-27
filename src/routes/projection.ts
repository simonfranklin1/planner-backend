import { FastifyInstance } from "fastify";
import { z } from "zod";
import { computeProjection } from "../services/projectionService";
export default async function routes(app: FastifyInstance) {
  app.post("/projection", async (req, reply) => {
    const bodySchema = z.object({
      startValue: z.number(),
      startYear: z.number(),
      rate: z.number().default(0.04),
    });
    const data = bodySchema.parse(req.body);
    const result = computeProjection(
      data.startValue,
      data.startYear,
      data.rate
    );
    return { projection: result };
  });
}
