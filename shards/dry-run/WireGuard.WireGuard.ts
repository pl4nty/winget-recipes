export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.wireguard.com/windows-client/',
		regex: /wireguard-x86-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://download.wireguard.com/windows-client/wireguard-x86-{version}.msi',
		'https://download.wireguard.com/windows-client/wireguard-amd64-{version}.msi',
		'https://download.wireguard.com/windows-client/wireguard-arm64-{version}.msi',
	],
});
