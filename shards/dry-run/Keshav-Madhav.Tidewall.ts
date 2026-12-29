export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Keshav-Madhav',
		repo: 'tidewall',
	},
	urls: [
		'https://github.com/Keshav-Madhav/tidewall/releases/download/v{version}/Tidewall-win-x64-Setup.exe',
		'https://github.com/Keshav-Madhav/tidewall/releases/download/v{version}/Tidewall-win-arm64-Setup.exe',
	],
});
