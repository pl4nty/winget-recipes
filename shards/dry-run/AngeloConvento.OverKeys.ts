export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'conventoangelo',
		repo: 'OverKeys',
	},
	urls: [
		'https://github.com/conventoangelo/OverKeys/releases/download/v{version}/overkeys_{version}_x64_setup.exe',
	],
});
