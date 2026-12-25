export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'farag2',
		repo: 'Sophia-Script-for-Windows',
	},
	urls: [
		'https://github.com/farag2/Sophia-Script-for-Windows/releases/download/{github.rawTag}/Sophia.Script.for.Windows.11.v{version}_WinGet.exe',
	],
});
