export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jrsoftware',
		repo: 'issrc',
		method: 'api-list',
		tagRegex: /^is-(?=6_)/,
		perPage: 50,
	},
	version: '{version|_|.}',
	urls: [
		'https://github.com/jrsoftware/issrc/releases/download/{github.rawTag}/innosetup-{packageVersion}.exe',
	],
});
