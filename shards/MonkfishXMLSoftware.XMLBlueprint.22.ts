export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://filedn.eu/l6hrQdIONMfS36XFW6FwzhS/',
		regex: /xmlblueprint-(22(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://filedn.eu/l6hrQdIONMfS36XFW6FwzhS/xmlblueprint-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.xmlblueprint.com/what-is-new.htm',
	},
});
