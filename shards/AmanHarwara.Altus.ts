export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amanharwara',
		repo: 'altus',
	},
	urls: [
		'https://github.com/amanharwara/altus/releases/download/{github.rawTag}/Altus-Setup-{version}.exe',
	],
});
