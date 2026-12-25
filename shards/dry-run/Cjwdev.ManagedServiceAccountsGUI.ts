import { versionHistory } from '../../scripts/shards-lib/Cjwdev';

export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://cjwdev.com/Software/MSAGUI/ManagedSvcAccountsGUIInstaller.zip',
			nestedInstallerMatches: ['MSAGUISetup.exe'],
		},
	],
	releaseNotes: versionHistory('MSAGUI'),
});
