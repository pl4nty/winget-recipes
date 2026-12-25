export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KeychainPGP',
		repo: 'keychainpgp',
	},
	urls: [
		'https://github.com/KeychainPGP/keychainpgp/releases/download/v{version}/KeychainPGP_{version}_x64-setup.exe',
	],
});
