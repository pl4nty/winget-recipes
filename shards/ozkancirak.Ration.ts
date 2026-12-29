export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ozkancirak',
		repo: 'Ration',
	},
	urls: [
		'https://github.com/ozkancirak/Ration/releases/download/v{version}/Ration-win-x64-Setup.exe',
	],
});
