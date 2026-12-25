export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'saghul',
		repo: 'txiki.js',
	},
	urls: [
		'https://github.com/saghul/txiki.js/releases/download/v{version}/txiki-windows-x86_64.zip',
	],
});
