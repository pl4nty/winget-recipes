export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EasyTidy',
		repo: 'EasyTidy',
	},
	urls: [
		'https://github.com/EasyTidy/EasyTidy/releases/download/{version}/EasyTidy_{version}_win-x64_Setup.exe',
	],
});
