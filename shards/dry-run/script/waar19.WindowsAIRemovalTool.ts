import { defineShard } from 'anthelion';
import { getLatestReleaseFromRedirect } from 'anthelion/github';

export default defineShard(async () => {
	const { version, rawTag } = await getLatestReleaseFromRedirect({ owner: 'waar19', repo: 'win-ai-tools' });
	const base = `https://github.com/waar19/win-ai-tools/releases/download/${rawTag}`;

	return {
		version: version.replace(/^(\d+\.\d+)\.0$/, '$1'),
		urls: () => [`${base}/WinAIRemovalTool_v${version}_win_x64_Setup.exe`, `${base}/WinAIRemovalTool.exe`],
	};
});
