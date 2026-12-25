export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lainx86',
		repo: 'InterpKit',
	},
	urls: [
		'https://github.com/lainx86/InterpKit/releases/download/{github.rawTag}/InterpKit-v{version}-Windows-x64.zip',
	],
});
