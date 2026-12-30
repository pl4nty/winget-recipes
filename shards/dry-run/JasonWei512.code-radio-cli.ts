export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JasonWei512',
		repo: 'code-radio-cli',
	},
	urls: [
		'https://github.com/JasonWei512/code-radio-cli/releases/download/{github.rawTag}/code-radio-{version}-windows-x64.exe',
		'https://github.com/JasonWei512/code-radio-cli/releases/download/{github.rawTag}/code-radio-{version}-windows-arm64.exe',
	],
});
