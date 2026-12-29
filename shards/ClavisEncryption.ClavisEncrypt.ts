export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'clavisenc',
		repo: 'FileEncryptionApp-updates',
	},
	urls: [
		'https://github.com/clavisenc/FileEncryptionApp-updates/releases/download/v{version}/Clavis-Setup.exe',
	],
});
