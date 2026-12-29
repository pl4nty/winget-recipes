export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xiSage',
		repo: 'ncmdump-net',
	},
	urls: [
		'https://github.com/xiSage/ncmdump-net/releases/download/v{version}/ncmdump-net-win-x64.zip',
		'https://github.com/xiSage/ncmdump-net/releases/download/v{version}/ncmdump-net-win-arm64.zip',
	],
});
