export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WowUp',
		repo: 'WowUp',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /^(?=v?\d+(?:\.\d+)*-beta)/,
	},
	urls: ['https://github.com/WowUp/WowUp/releases/download/v{version}/WowUp-Setup-{version}.exe'],
});
