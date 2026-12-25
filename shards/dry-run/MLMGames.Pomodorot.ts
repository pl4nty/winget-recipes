export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mlm-games',
		repo: 'pomodorot',
	},
	urls: ['https://github.com/mlm-games/pomodorot/releases/download/{version}/pomodorot.exe'],
});
