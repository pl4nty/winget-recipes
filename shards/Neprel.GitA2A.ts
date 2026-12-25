export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'neprel',
		repo: 'git-a2a',
	},
	urls: [
		'https://github.com/neprel/git-a2a/releases/download/v{version}/git-a2a_{version}_windows_amd64.zip',
		'https://github.com/neprel/git-a2a/releases/download/v{version}/git-a2a_{version}_windows_arm64.zip',
	],
});
