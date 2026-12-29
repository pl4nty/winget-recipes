export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'basmulder03',
		repo: 'repo-keeper',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/basmulder03/repo-keeper/releases/download/v{version}/repo-keeper_{version}_windows_arm64.zip',
		'https://github.com/basmulder03/repo-keeper/releases/download/v{version}/repo-keeper_{version}_windows_amd64.zip',
	],
});
