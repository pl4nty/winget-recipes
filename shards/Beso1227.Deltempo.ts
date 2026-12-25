export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Beso1227',
		repo: 'Deltempo',
	},
	urls: [
		'https://github.com/Beso1227/Deltempo/releases/download/{github.rawTag}/Deltempo.exe',
		'https://github.com/Beso1227/Deltempo/releases/download/{github.rawTag}/Deltempo-arm64.exe',
	],
});
