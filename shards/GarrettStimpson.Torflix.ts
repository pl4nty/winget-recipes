export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gary23w',
		repo: 'torflix',
	},
	urls: [
		'https://github.com/gary23w/torflix/releases/download/v{version}/Torflix-Setup-{version}.exe',
		'https://github.com/gary23w/torflix/releases/download/v{version}/Torflix-Setup-{version}-arm64.exe',
	],
});
