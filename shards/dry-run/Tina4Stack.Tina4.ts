export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tina4stack',
		repo: 'tina4',
	},
	urls: [
		'https://github.com/tina4stack/tina4/releases/download/v{version}/tina4-windows-amd64.exe',
	],
});
