export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'masonhuemmer',
		repo: 'jkins',
	},
	urls: [
		'https://github.com/masonhuemmer/jkins/releases/download/{github.rawTag}/jkins_{version}_windows_arm64.zip',
		'https://github.com/masonhuemmer/jkins/releases/download/{github.rawTag}/jkins_{version}_windows_amd64.zip',
	],
});
