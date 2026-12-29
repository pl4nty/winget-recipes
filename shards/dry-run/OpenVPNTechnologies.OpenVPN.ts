export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://openvpn.net/community/',
		regex: /OpenVPN-(\d+(?:[._]\d+)+)-I001-x86\.msi/i,
	},
	urls: [
		'https://swupdate.openvpn.org/community/releases/OpenVPN-{version}-I001-x86.msi',
		'https://swupdate.openvpn.org/community/releases/OpenVPN-{version}-I001-amd64.msi',
		'https://swupdate.openvpn.org/community/releases/OpenVPN-{version}-I001-arm64.msi',
	],
});
