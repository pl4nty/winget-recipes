export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://playlanapp.ru',
		regex: /playLAN-setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://api.playlanapp.ru/dl/playLAN-setup-{version}.exe'],
});
