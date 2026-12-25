export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lutzroeder',
		repo: 'netron',
	},
	urls: [
		'https://github.com/lutzroeder/netron/releases/download/v{version}/Netron-Setup-{version}.exe',
	],
});
