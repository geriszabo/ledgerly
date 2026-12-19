import Fastify, { type FastifyServerOptions } from "fastify";

type BuildAppOptions = {
  logger?: FastifyServerOptions["logger"];
};

export const buildApp = (options: BuildAppOptions = {}) => {
  const fastify = Fastify({
    logger: options.logger ?? true
  });

  fastify.get("/health", function (request, reply) {
    reply.send({ status: "ok" });
  });

  fastify.listen({ port: 3000 }, function (err, address) {
    if (err) {
      fastify.log.error(err);
      process.exit(1);
    }
  });
};
