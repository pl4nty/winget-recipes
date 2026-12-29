export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.crealogix.com/en/products/payeye/',
		regex: /PayEye_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://files.crealogix.com/dpay/rmp/payeye/driver/PayEye_{version}.exe'],
});
