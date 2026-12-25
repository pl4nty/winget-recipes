import { versionHistory } from '../../scripts/shards-lib/Cjwdev';

export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://cjwdev.com/Software/GroupMan/GroupManagerFreeInstaller.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['GroupManagerFreeSetup.exe'],
		},
	],
	releaseNotes: versionHistory('GroupMan'),
});
