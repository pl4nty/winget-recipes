export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.moosprojectviewer.com/downloads/',
		regex: /downloads\/MOOS-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.moosprojectviewer.com/downloads/MOOS-{version}.exe'],
});
