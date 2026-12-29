export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.crealogix.com/en/products/qr-giromat-g400-g130/',
		regex: /driver\/Giromat_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://files.crealogix.com/dpay/rmp/g400/driver/Giromat_{version}.exe'],
});
