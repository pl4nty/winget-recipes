export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jeray665',
		repo: 'Tidy',
	},
	urls: [
		'https://github.com/Jeray665/Tidy/releases/download/v{version}/Tidy-Setup.exe',
	],
});
