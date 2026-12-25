export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cookiekira',
		repo: 'DCTravelerCli',
	},
	urls: [
		'https://github.com/Cookiekira/DCTravelerCli/releases/download/{github.rawTag}/DCTravelerCli-v{version}-win-x64-aot.zip',
	],
});
