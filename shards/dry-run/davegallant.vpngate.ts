export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'davegallant',
		repo: 'vpngate',
	},
	urls: [
		'https://github.com/davegallant/vpngate/releases/download/v{version}/vpngate_{version}_windows_386.zip',
		'https://github.com/davegallant/vpngate/releases/download/v{version}/vpngate_{version}_windows_arm64.zip',
		'https://github.com/davegallant/vpngate/releases/download/v{version}/vpngate_{version}_windows_amd64.zip',
	],
});
