export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stoplightio',
		repo: 'studio',
		tagRegex: /-stable\..*$/,
	},
	urls: [
		'https://github.com/stoplightio/studio/releases/download/{github.rawTag}/stoplight-studio-win.exe',
	],
});
