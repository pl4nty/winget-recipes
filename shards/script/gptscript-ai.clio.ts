import { defineShard } from 'anthelion';
import { getLatestReleaseFromRedirect } from 'anthelion/github';

// Upstream keeps the leading "v" in PackageVersion (v0.2.0), which JSON shards always strip.
export default defineShard(async () => {
	const { rawTag } = await getLatestReleaseFromRedirect({ owner: 'gptscript-ai', repo: 'clio' });
	const base = `https://github.com/gptscript-ai/clio/releases/download/${rawTag}/clio_${rawTag}_windows`;

	return {
		version: rawTag,
		urls: () => [`${base}_amd64.zip`, `${base}_arm64.zip`],
		releaseNotes: { source: 'github', owner: 'gptscript-ai', repo: 'clio', tag: rawTag },
	};
});
