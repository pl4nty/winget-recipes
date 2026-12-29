export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.radmin-vpn.com/',
		regex: /files\/Radmin_VPN_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://download.radmin-vpn.com/download/files/Radmin_VPN_{version}.exe'],
});
