export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'smirsyad',
		repo: 'downtrail',
	},
	urls: [
		'https://github.com/smirsyad/downtrail/releases/download/v{version}/Downtrail-{version}-setup-x64.exe',
	],
});
