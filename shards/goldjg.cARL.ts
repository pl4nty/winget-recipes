export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'goldjg',
		repo: 'cARL',
	},
	urls: [
		'https://github.com/goldjg/cARL/releases/download/{github.rawTag}/carl_{version}_windows_amd64.zip',
	],
});
