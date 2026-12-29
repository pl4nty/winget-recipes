export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xenia-canary',
		repo: 'xenia-canary-releases',
	},
	urls: [
		'https://github.com/xenia-canary/xenia-canary-releases/releases/download/{version}/xenia_canary_windows.zip',
	],
});
