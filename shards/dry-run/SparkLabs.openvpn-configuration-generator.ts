export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thesparklabs',
		repo: 'openvpn-configuration-generator',
	},
	urls: [
		'https://github.com/thesparklabs/openvpn-configuration-generator/releases/download/{version}/ovpngen-{version}-windows.exe',
	],
});
