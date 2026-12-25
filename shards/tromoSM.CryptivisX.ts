export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tromoSM',
		repo: 'CryptivisX',
	},
	urls: [
		'https://github.com/tromoSM/CryptivisX/releases/download/v{version}/CryptivisX-windows-installer.exe',
	],
});
