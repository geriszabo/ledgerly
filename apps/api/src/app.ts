import Fastify, { type FastifyServerOptions } from "fastify";

type BuildAppOptions = {
  logger?: FastifyServerOptions["logger"];
};

export const buildApp = (options: BuildAppOptions = {}) => {
  const app = Fastify({
    logger: options.logger ?? true,
  });

  app.get("/health", function (request, reply) {
    reply.send({ status: "ok" });
  });

  return app;
};
