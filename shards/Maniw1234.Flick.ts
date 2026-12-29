export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Maniw1234',
		repo: 'flick',
	},
	urls: [
		'https://github.com/Maniw1234/flick/releases/download/v{version}/Flick-Setup.exe',
	],
});
