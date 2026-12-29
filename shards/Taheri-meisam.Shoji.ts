export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Taheri-meisam',
		repo: 'shoji',
	},
	urls: [
		'https://github.com/Taheri-meisam/shoji/releases/download/v{version}/Shoji-Setup.exe',
	],
});
