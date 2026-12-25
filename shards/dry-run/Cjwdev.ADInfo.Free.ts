import { versionHistory } from '../../scripts/shards-lib/Cjwdev';

export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://cjwdev.com/Software/ADReportingTool/ADInfoInstaller.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['AdInfoInstaller.msi'],
		},
	],
	releaseNotes: versionHistory('ADReportingTool'),
});
