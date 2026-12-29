export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rcmaehl',
		repo: 'MSEdgeRedirect',
	},
	urls: [
		'https://github.com/rcmaehl/MSEdgeRedirect/releases/download/{version}/MSEdgeRedirect.exe',
	],
});
