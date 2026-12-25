export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sandreas',
		repo: 'tone',
	},
	urls: [
		'https://github.com/sandreas/tone/releases/download/{github.rawTag}/tone-{version}-win-x64.zip',
	],
});
