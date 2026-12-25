export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cgsecurity.org/wiki/TestDisk_Download',
		regex: /\/(?<file>testdisk-(?<version>\d+(?:\.\d+)+)(?:-WIP)?)\.win64\.zip"/i,
	},
	urls: ['https://www.cgsecurity.org/{captures.file}.win64.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.cgsecurity.org/wiki/TestDisk_Download',
	},
});
