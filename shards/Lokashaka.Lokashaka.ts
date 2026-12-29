export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Lokashaka',
		repo: 'lokashaka-app',
	},
	urls: [
		'https://github.com/Lokashaka/lokashaka-app/releases/download/v{version}/LokashakaSetup-{version}.exe',
	],
});
