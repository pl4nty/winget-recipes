import { versionHistory } from '../../scripts/shards-lib/Cjwdev';

export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://cjwdev.com/Software/GetLocalAdminsGUI/GetLocalAdminsGUI.zip',
			nestedInstallerMatches: ['GetLocalAdminsGUISetup.exe'],
		},
	],
	releaseNotes: versionHistory('GetLocalAdminsGUI'),
});
