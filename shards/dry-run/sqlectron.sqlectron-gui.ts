export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sqlectron',
		repo: 'sqlectron',
	},
	urls: [
		'https://github.com/sqlectron/sqlectron/releases/download/v{version}/sqlectron-Setup-{version}.exe',
	],
});
