export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'git-fire',
		repo: 'git-rain',
	},
	urls: [
		'https://github.com/git-fire/git-rain/releases/download/{github.rawTag}/git-rain_{version}_windows_386.zip',
		'https://github.com/git-fire/git-rain/releases/download/{github.rawTag}/git-rain_{version}_windows_amd64.zip',
		'https://github.com/git-fire/git-rain/releases/download/{github.rawTag}/git-rain_{version}_windows_arm64.zip',
	],
});
