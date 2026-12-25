import type { AnthelionConfig } from 'anthelion/config';

const concurrency = Number(process.env.ANTHELION_CONCURRENCY) || undefined;

export default {
	shardsDirectory: process.env.ANTHELION_SHARDS_DIR || undefined,
	concurrency,
	dryRunConcurrency: concurrency,
} satisfies AnthelionConfig;
