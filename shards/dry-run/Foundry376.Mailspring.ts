export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Foundry376',
		repo: 'Mailspring',
	},
	urls: [
		'https://github.com/Foundry376/Mailspring/releases/download/{version}/MailspringSetup.exe',
	],
});
