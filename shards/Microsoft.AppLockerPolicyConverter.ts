export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MicrosoftDocs',
		repo: 'WDAC-Toolkit',
	},
	urls: [
		'https://github.com/MicrosoftDocs/WDAC-Toolkit/releases/download/v{version}/AppLockerPolicyConverter.zip',
	],
});
