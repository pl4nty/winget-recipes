export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WowUp',
		repo: 'WowUp.CF',
	},
	urls: [
		'https://github.com/WowUp/WowUp.CF/releases/download/v{version}/WowUp-CF-Setup-{version}.exe',
	],
});
