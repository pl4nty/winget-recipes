import { versionHistory } from '../../scripts/shards-lib/Cjwdev';

export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://cjwdev.com/Software/AccountReset/AccountResetInstaller.zip',
			nestedInstallerMatches: ['AccountResetInstaller.exe'],
		},
	],
	releaseNotes: versionHistory('AccountReset'),
});
