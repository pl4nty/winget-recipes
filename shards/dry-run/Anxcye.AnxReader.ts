export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Anxcye',
		repo: 'anx-reader',
	},
	urls: [
		'https://github.com/Anxcye/anx-reader/releases/download/v{version}/Anx-Reader-windows-{version}.exe',
	],
});
