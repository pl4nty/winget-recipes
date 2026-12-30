export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Fei-xiangShi',
		repo: 'Rustle',
	},
	urls: [
		'https://github.com/Fei-xiangShi/Rustle/releases/download/{github.rawTag}/rustle-{version}-windows-x86_64.msi',
	],
});
