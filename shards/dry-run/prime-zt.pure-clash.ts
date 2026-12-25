export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'prime-zt',
		repo: 'pure-clash',
	},
	urls: [
		'https://github.com/prime-zt/pure-clash/releases/download/v{version}/pure-clash-{version}-windows-x64-setup.exe',
	],
});
