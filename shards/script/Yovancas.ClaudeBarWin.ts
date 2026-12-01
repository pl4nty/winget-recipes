import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// The Inno Setup installer is 32-bit but installs the x64 app, and newer
// releases without the setup asset must be skipped, so api-sort with an asset
// filter is combined with an architecture override.
export default defineShard(async () => {
	const { version, rawTag } = await getLatestRelease({
		owner: 'Yovancas',
		repo: 'claudebar-win',
		sortByVersion: true,
		assetRegex: '^ClaudeBarWin-Setup-\\d+(?:\\.\\d+)+\\.exe$',
	});

	return {
		version,
		urls: () => [
			{
				url: `https://github.com/Yovancas/claudebar-win/releases/download/${rawTag}/ClaudeBarWin-Setup-${version}.exe`,
				architecture: 'x64',
			},
		],
	};
});
