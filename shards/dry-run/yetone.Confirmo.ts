export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yetone',
		repo: 'confirmo-releases',
	},
	urls: [
		'https://github.com/yetone/confirmo-releases/releases/download/v{version}/confirmo-{version}-setup.exe',
	],
});
