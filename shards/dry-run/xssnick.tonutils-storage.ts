export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xssnick',
		repo: 'tonutils-storage',
	},
	urls: [
		'https://github.com/xssnick/tonutils-storage/releases/download/v{version}/tonutils-storage-x64.exe',
	],
});
