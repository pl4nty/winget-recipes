export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'andreagrandi',
		repo: 'logbasset',
	},
	urls: [
		'https://github.com/andreagrandi/logbasset/releases/download/{github.rawTag}/logbasset_Windows_x86_64.zip',
	],
});
