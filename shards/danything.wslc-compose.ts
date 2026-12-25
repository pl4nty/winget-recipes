export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'danything',
		repo: 'wslc-compose',
	},
	urls: [
		'https://github.com/danything/wslc-compose/releases/download/{github.rawTag}/wslc-compose.exe',
	],
});
