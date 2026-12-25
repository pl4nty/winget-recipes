export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'itsnateai',
		repo: 'MicMute',
	},
	urls: ['https://github.com/itsnateai/MicMute/releases/download/v{version}/MicMute.exe'],
});
