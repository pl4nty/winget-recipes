export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'elwina',
		repo: 'VibeArk',
	},
	urls: ['https://github.com/elwina/VibeArk/releases/download/{github.rawTag}/vibeark.exe'],
});
