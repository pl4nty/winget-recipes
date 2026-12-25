export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bgreenwell',
		repo: 'git-ego',
	},
	urls: [
		'https://github.com/bgreenwell/git-ego/releases/download/{github.rawTag}/git-ego-v{version}-windows-arm64.zip',
		'https://github.com/bgreenwell/git-ego/releases/download/{github.rawTag}/git-ego-v{version}-windows-x86_64.zip',
	],
});
