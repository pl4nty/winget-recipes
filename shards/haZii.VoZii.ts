export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'haZiinstinct',
		repo: 'VoZii',
	},
	urls: ['https://github.com/haZiinstinct/VoZii/releases/download/{github.rawTag}/VoZii.exe'],
});
