export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lkasdorf',
		repo: 'SEPA-Validator',
	},
	urls: [
		'https://github.com/lkasdorf/SEPA-Validator/releases/download/v{version}/SEPA-Validator-{version}-windows-x64-setup.exe',
	],
});
