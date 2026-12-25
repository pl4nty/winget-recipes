export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Securepoint',
		repo: 'openvpn-client',
	},
	urls: [
		'https://github.com/Securepoint/openvpn-client/releases/download/{version}/openvpn-client-installer-{version}.msi',
	],
});
