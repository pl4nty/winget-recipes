export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ichemlabs.com/download',
		regex: /ChemDoodle3D-windows-x64-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.ichemlabs.com/downloads/ChemDoodle3D-windows-x64-{version}.exe'],
});
