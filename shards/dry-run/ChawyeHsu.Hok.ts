export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chawyehsu',
		repo: 'hok',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/chawyehsu/hok/releases/download/v{version}/hok-i686-pc-windows-msvc.zip',
		'https://github.com/chawyehsu/hok/releases/download/v{version}/hok-x86_64-pc-windows-msvc.zip',
		'https://github.com/chawyehsu/hok/releases/download/v{version}/hok-aarch64-pc-windows-msvc.zip',
	],
});
