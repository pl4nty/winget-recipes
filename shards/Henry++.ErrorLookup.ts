export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'henrypp',
		repo: 'errorlookup',
		tagRegex: /^\./,
	},
	urls: [
		'https://github.com/henrypp/errorlookup/releases/download/{github.rawTag}/errorlookup-{version}-setup.exe',
	],
});
