export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Deimz',
		repo: 'SoundKeeper',
	},
	urls: ['https://github.com/Deimz/SoundKeeper/releases/download/{github.rawTag}/SoundKeeper.exe'],
});
