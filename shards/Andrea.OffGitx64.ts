export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NuggiDev',
		repo: 'OffGit',
	},
	urls: ['https://github.com/NuggiDev/OffGit/releases/download/{github.rawTag}/OffGitx64.exe'],
});
