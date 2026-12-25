export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://privadovpn.com/apps/win/Setup_PrivadoVPN_latest.exe'],
	state: {
		source: 'response-header',
		url: 'https://privadovpn.com/apps/win/Setup_PrivadoVPN_latest.exe',
		header: 'etag',
	},
	replace: true,
});
