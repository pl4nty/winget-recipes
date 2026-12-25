export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nohwnd',
		repo: 'boxboard',
	},
	urls: [
		'https://github.com/nohwnd/boxboard/releases/download/{github.rawTag}/Boxboard-win-x64.zip',
	],
});
