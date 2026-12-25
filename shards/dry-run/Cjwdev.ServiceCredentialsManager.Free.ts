import { versionHistory } from '../../scripts/shards-lib/Cjwdev';

export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://cjwdev.com/Software/ServiceCredMan/ServiceCredentialsManagerFreeInstaller.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['ServiceCredentialsManagerFreeInstaller.exe'],
		},
	],
	releaseNotes: versionHistory('ServiceCredMan'),
});
