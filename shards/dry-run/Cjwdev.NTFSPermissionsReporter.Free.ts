import { versionHistory } from '../../scripts/shards-lib/Cjwdev';

export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://cjwdev.com/Software/NtfsReports/NtfsPermissionsReporterInstaller.zip',
			nestedInstallerMatches: ['NtfsPermissionsReporterInstaller.exe'],
		},
	],
	releaseNotes: versionHistory('NtfsReports'),
});
