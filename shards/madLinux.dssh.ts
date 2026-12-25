export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'madLinux7',
		repo: 'dssh',
	},
	urls: ['https://github.com/madLinux7/dssh/releases/download/{github.rawTag}/dssh.exe'],
});
