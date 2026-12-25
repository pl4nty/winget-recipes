export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iOfficeAI',
		repo: 'OfficeCLI',
	},
	urls: [
		'https://github.com/iOfficeAI/OfficeCLI/releases/download/v{version}/officecli-win-x64.exe',
		'https://github.com/iOfficeAI/OfficeCLI/releases/download/v{version}/officecli-win-arm64.exe',
	],
});
