export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nvaccess',
		repo: 'nvda',
		tagRegex: /^release-/,
	},
	urls: ['https://github.com/nvaccess/nvda/releases/download/{github.rawTag}/nvda_{version}.exe'],
});
