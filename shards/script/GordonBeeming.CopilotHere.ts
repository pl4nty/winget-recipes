import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';
import { match } from 'anthelion/helpers';

// GitHub's latest release is a rolling cli-latest tag; versioned tags wrap the version in a prefix and a commit
// suffix (cli-v2026.10.08.1-428859a is 2026.10.08.1).
export default defineShard(async () => {
	const { rawTag } = await getLatestRelease({ owner: 'GordonBeeming', repo: 'copilot_here', tagRegex: '^cli-v\\d' });
	const {
		groups: [version],
	} = match(rawTag, /^cli-v(\d+(?:\.\d+)+)-[0-9a-f]+$/i, `Unexpected copilot_here tag ${rawTag}`);
	const base = `https://github.com/GordonBeeming/copilot_here/releases/download/${rawTag}/copilot_here-win`;

	return {
		version,
		urls: () => [`${base}-arm64.zip`, `${base}-x64.zip`],
		releaseNotes: { source: 'github', owner: 'GordonBeeming', repo: 'copilot_here', tag: rawTag },
	};
});
