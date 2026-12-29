export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SeniorX52',
		repo: 'haltmode-site',
	},
	urls: [
		'https://github.com/SeniorX52/haltmode-site/releases/download/v{version}/Halt-Setup-{version}.exe',
	],
});
