export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'andybochmann',
		repo: 'DevKill',
	},
	urls: ['https://github.com/andybochmann/DevKill/releases/download/{github.rawTag}/devkill.exe'],
});
