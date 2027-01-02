export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yotam1001',
		repo: 'tide-music',
	},
	urls: [
		'https://github.com/yotam1001/tide-music/releases/download/v{version}/TideSetup.exe',
	],
});
