export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'git-fire',
		repo: 'git-fire',
	},
	urls: [
		'https://github.com/git-fire/git-fire/releases/download/{github.rawTag}/git-fire_{version}_windows_386.zip',
		'https://github.com/git-fire/git-fire/releases/download/{github.rawTag}/git-fire_{version}_windows_amd64.zip',
		'https://github.com/git-fire/git-fire/releases/download/{github.rawTag}/git-fire_{version}_windows_arm64.zip',
	],
});
