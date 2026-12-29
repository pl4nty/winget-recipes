export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'CodeContracts',
	},
	urls: [
		'https://github.com/microsoft/CodeContracts/releases/download/v{version}/Contracts.devlab9ts.msi',
	],
});
