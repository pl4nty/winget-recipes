export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ggonn-arg',
		repo: 'gonix',
	},
	urls: [
		'https://github.com/ggonn-arg/gonix/releases/download/v{version}/gonix-winget.zip',
	],
});
