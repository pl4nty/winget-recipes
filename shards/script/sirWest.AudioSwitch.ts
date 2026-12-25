import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// Tags leave out trailing zeros (3.3) while the setup is AudioSwitchSetup-3.3.0-win-x64.exe with file version 3.3.0.0.
export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'sirWest',
		repo: 'AudioSwitch',
		useLatestEndpoint: true,
		assetRegex: '^AudioSwitchSetup-\\d+\\.\\d+\\.\\d+-win-x64\\.exe$',
	});
	const [url] = release.urls();
	const version = url?.match(/AudioSwitchSetup-(\d+\.\d+\.\d+)-win-x64\.exe$/)?.[1];
	if (!url || !version) throw new Error(`No x64 setup in AudioSwitch release ${release.rawTag}`);

	return {
		version: `${version}.0`,
		urls: () => [{ url, architecture: 'x64' }],
		releaseNotes: { source: 'github', owner: 'sirWest', repo: 'AudioSwitch', tag: release.rawTag },
	};
});
