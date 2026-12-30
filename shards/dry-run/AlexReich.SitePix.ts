export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alexreich',
		repo: 'SitePix',
	},
	urls: [
		'https://github.com/alexreich/SitePix/releases/download/{github.rawTag}/SitePix-Setup-{version}.exe',
	],
});
