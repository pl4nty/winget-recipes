export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lejyfps',
		repo: 'winchisel',
	},
	urls: [
		'https://github.com/lejyfps/winchisel/releases/download/v{version}/Winchisel-Setup-x64.exe',
	],
});
