export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'invowk',
		repo: 'invowk',
	},
	urls: [
		'https://github.com/invowk/invowk/releases/download/{github.rawTag}/invowk_{version}_windows_amd64.zip',
	],
});
