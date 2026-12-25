export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nymtech',
		repo: 'nym-vpn-client',
		tagRegex: /^nym-vpn-v/,
	},
	urls: [
		'https://github.com/nymtech/nym-vpn-client/releases/download/{github.rawTag}/NymVPN_{version}_x64-setup.exe',
		'https://github.com/nymtech/nym-vpn-client/releases/download/{github.rawTag}/NymVPN_{version}_arm64-setup.exe',
	],
});
