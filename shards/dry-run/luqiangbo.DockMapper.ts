export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'luqiangbo',
		repo: 'dock-mapper',
	},
	urls: [
		'https://github.com/luqiangbo/dock-mapper/releases/download/{github.rawTag}/dock-mapper_{version}_x64-setup.exe',
	],
});
