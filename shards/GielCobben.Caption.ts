export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gielcobben',
		repo: 'caption',
	},
	urls: [
		'https://github.com/gielcobben/caption/releases/download/{github.rawTag}/caption-setup-{version}.exe',
	],
});
