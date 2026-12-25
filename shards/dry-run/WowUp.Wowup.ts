export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WowUp',
		repo: 'WowUp',
	},
	urls: ['https://github.com/WowUp/WowUp/releases/download/v{version}/WowUp-Setup-{version}.exe'],
});
