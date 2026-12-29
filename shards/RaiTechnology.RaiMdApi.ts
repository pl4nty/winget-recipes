export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.raitechnology.com/raimdapi/',
		regex: /raimdapi-(\d+\.\d+\.\d+-\d+)-win64-setup\.exe/i,
	},
	urls: ['https://www.raitechnology.com/raimdapi/raimdapi-{version}-win64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.raitechnology.com/raimdapi/',
	},
});
