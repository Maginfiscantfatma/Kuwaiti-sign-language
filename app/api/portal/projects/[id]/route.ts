import { changeSent } from "@/lib/server/changes";
import { bodyOf, idOf, reply, textOf } from "@/lib/server/http";

/** PATCH { version, name, goal }, or { version, status, message }: see changeSent for who may do what. */
export const PATCH = (request: Request, { params }: { params: Promise<{ id: string }> }) =>
  reply(async (person) =>
    changeSent("projects", idOf((await params).id), person, await bodyOf(request), ({ name, goal }) => ({
      name: textOf(name, 80),
      goal: textOf(goal, 400),
    })),
  );
