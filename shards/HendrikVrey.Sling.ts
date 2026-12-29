export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HendrikVrey',
		repo: 'Sling',
	},
	urls: [
		'https://github.com/HendrikVrey/Sling/releases/download/v{version}/Sling-Setup.exe',
	],
});
