export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rsgames-zgp',
		repo: 'rsgames-client-releases',
	},
	urls: [
		'https://github.com/rsgames-zgp/rsgames-client-releases/releases/download/v{version}/rsg-windows-x86_64.exe',
	],
});
