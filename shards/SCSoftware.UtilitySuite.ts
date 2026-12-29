export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sc-software-tools',
		repo: 'sc-utility-suite-dist',
		method: 'api-sort',
		tagRegex: /^suite-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/sc-software-tools/sc-utility-suite-dist/releases/download/{github.rawTag}/SC_Utility_Suite_Setup_v{version}.exe',
	],
});
