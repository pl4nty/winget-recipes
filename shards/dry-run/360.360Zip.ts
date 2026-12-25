export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.360totalsecurity.com/en/download-free-360-zip/',
		regex: /free\.360totalsecurity\.com\/360zip\/360zip_setup_(\d+(?:\.\d+){3})\.exe/i,
	},
	urls: ['https://free.360totalsecurity.com/360zip/360zip_setup_{version}.exe'],
});
