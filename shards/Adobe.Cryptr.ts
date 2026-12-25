export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'adobe',
		repo: 'cryptr',
	},
	urls: [
		'https://github.com/adobe/cryptr/releases/download/{github.rawTag}/Cryptr.Setup.{version}.exe',
	],
});
