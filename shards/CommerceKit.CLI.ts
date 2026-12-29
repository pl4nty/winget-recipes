export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'commercekit-tools',
		repo: 'cli',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /^cli-v/,
	},
	urls: [
		'https://github.com/commercekit-tools/cli/releases/download/{github.rawTag}/commercekit-v{version}-windows-x64.zip',
		'https://github.com/commercekit-tools/cli/releases/download/{github.rawTag}/commercekit-v{version}-windows-arm64.zip',
	],
});
