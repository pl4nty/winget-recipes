export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://bimvision.eu/release-notes/',
		regex: /BIMvision%20(\d+(?:\.\d+)+)%20Setup\.exe/i,
	},
	urls: ['https://download-datacomp.com.pl/bimvision/setup/BIMvision%20{version}%20Setup.exe'],
});
