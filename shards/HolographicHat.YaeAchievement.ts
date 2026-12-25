export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HolographicHat',
		repo: 'Yae',
	},
	urls: [
		'https://github.com/HolographicHat/Yae/releases/download/{github.rawTag}/YaeAchievement.exe',
	],
});
