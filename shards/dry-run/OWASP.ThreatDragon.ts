export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OWASP',
		repo: 'threat-dragon',
	},
	urls: [
		'https://github.com/OWASP/threat-dragon/releases/download/v{version}/Threat-Dragon-ng-Setup-{version}.exe',
	],
});
