export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jzbz',
		repo: 'rpgp',
	},
	urls: [
		'https://github.com/jzbz/rpgp/releases/download/v{version}/rpgp-v{version}-x86_64-setup.exe',
	],
});
