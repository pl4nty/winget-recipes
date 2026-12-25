export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Syncplay',
		repo: 'syncplay',
	},
	urls: [
		'https://github.com/Syncplay/syncplay/releases/download/v{version}/Syncplay-{version}-Setup.exe',
	],
});
