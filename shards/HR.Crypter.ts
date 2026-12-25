export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HR',
		repo: 'Crypter',
	},
	urls: [
		'https://github.com/HR/Crypter/releases/download/{github.rawTag}/Crypter-Setup-{version}.exe',
	],
});
