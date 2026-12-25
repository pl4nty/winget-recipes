export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sharkboy-j',
		repo: 'Kebler',
	},
	urls: ['https://github.com/Sharkboy-j/Kebler/releases/download/{github.rawTag}/Installer.exe'],
});
