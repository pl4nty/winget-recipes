export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://electron-update.fathom.video/update/win32/0.0.0/RELEASES',
		regex: /FathomVideo-(\d+(?:\.\d+)+)-full/i,
	},
	urls: ['https://electron-update.fathom.video/download/file/Fathom-{version}.Setup.exe'],
});
