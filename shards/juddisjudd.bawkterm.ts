export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'juddisjudd',
		repo: 'bawkterm',
	},
	urls: [
		'https://github.com/juddisjudd/bawkterm/releases/download/v{version}/bawkterm-{version}-setup.exe',
	],
});
