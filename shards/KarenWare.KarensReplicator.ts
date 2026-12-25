export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.karenware.com/powertools/karens-replicator-backup-utility',
		regex: /\/d\/Karens-Replicator-v(\d+(?:\.\d+)+)-Setup\.exe/i,
	},
	version: {
		source: 'file',
	},
	urls: ['https://www.karenware.com/d/Karens-Replicator-v{version}-Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.karenware.com/powertools/karens-replicator-backup-utility',
	},
});
