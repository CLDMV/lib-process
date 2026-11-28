/**
 *
 *	@Project: @cldmv/lib-process
 *	@Filename: tests/fixtures/take-once.mjs
 *	@Date: 2026-11-28T09:43:01+00:00 (1795858981)
 *	@Author: Nate Corcoran <CLDMV>
 *	@Email: <Shinrai@users.noreply.github.com>
 *	-----
 *	@Last modified by: Nate Corcoran <CLDMV> (Shinrai@users.noreply.github.com)
 *	@Last modified time: 2026-11-28T15:04:43-08:00 (1795907083)
 *	-----
 *	@Copyright: Copyright (c) 2013-2026 Catalyzed Motivation Inc. All rights reserved.
 *
 */

// Takes the folder in argv[3] once, with lock() or alive.hold() as argv[2] says, prints how
// long that took in ms, releases it and exits. A failure prints the error code and exits 1.
import { alive, lock } from "../../src/index.mjs";

const [, , how, target] = process.argv;
const started = Date.now();
try {
	const handle = how === "lock" ? await lock(target) : await alive.hold(target);
	process.stdout.write(`${Date.now() - started}\n`);
	await (how === "lock" ? handle.release() : handle.close());
} catch (error) {
	process.stdout.write(`${error.code ?? error.message}\n`);
	process.exit(1);
}
