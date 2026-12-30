export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'github',
		repo: 'copilot-cli',
		method: 'api-list',
		kind: 'prerelease',
	},
	version: 'v{version}',
	urls: [
		'https://github.com/github/copilot-cli/releases/download/{github.rawTag}/copilot-win32-arm64.zip',
		'https://github.com/github/copilot-cli/releases/download/{github.rawTag}/copilot-win32-x64.zip',
		'https://github.com/github/copilot-cli/releases/download/{github.rawTag}/copilot-arm64.msi',
		'https://github.com/github/copilot-cli/releases/download/{github.rawTag}/copilot-x64.msi',
	],
});
