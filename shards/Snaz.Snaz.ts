export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JimmyAppelt',
		repo: 'Snaz',
	},
	urls: ['https://github.com/JimmyAppelt/Snaz/releases/download/{github.rawTag}/SnazSetup.exe'],
});
