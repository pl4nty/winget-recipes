export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.raitechnology.com/raimdapi/',
		regex: /raims-(\d+\.\d+\.\d+-\d+)-win64-setup\.exe/i,
	},
	urls: ['https://www.raitechnology.com/raimdapi/raims-{version}-win64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.raitechnology.com/raimdapi/',
	},
});
