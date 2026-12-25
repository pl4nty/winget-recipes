export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SuperGness',
		repo: 'codey',
	},
	urls: [
		'https://github.com/SuperGness/codey/releases/download/v{version}/Codey-{version}-windows-x64-setup.exe',
	],
});
