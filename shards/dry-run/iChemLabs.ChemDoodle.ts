export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ichemlabs.com/download',
		regex: /ChemDoodle-windows-x64-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.ichemlabs.com/downloads/ChemDoodle-windows-x64-{version}.exe'],
});
