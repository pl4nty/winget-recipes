export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dlbroadfoot',
		repo: 'bitbucket-cli',
	},
	urls: [
		'https://github.com/dlbroadfoot/bitbucket-cli/releases/download/{github.rawTag}/bb_{version}_windows_386.msi',
		'https://github.com/dlbroadfoot/bitbucket-cli/releases/download/{github.rawTag}/bb_{version}_windows_386.zip',
		'https://github.com/dlbroadfoot/bitbucket-cli/releases/download/{github.rawTag}/bb_{version}_windows_amd64.msi',
		'https://github.com/dlbroadfoot/bitbucket-cli/releases/download/{github.rawTag}/bb_{version}_windows_amd64.zip',
		'https://github.com/dlbroadfoot/bitbucket-cli/releases/download/{github.rawTag}/bb_{version}_windows_arm64.msi',
		'https://github.com/dlbroadfoot/bitbucket-cli/releases/download/{github.rawTag}/bb_{version}_windows_arm64.zip',
	],
});
