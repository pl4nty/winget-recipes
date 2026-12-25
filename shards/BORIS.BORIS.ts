export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'olivierfriard',
		repo: 'BORIS',
	},
	urls: [
		'https://github.com/olivierfriard/BORIS/releases/download/{github.rawTag}/boris-{version}-win64-setup.exe',
	],
});
