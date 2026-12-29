export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://geti2p.net/en/download/easyinstall',
		regex: />Android<\/h\d+><p\s*class=text-muted>v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://files.i2p.net/{version}/I2P-Windows-Easy-Install-Bundle.exe'],
});
