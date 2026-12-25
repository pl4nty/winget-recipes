export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blindpandas',
		repo: 'bookworm',
	},
	urls: [
		'https://github.com/blindpandas/bookworm/releases/download/{version}/Bookworm-{version}-x86-setup.exe',
		'https://github.com/blindpandas/bookworm/releases/download/{version}/Bookworm-{version}-x64-setup.exe',
	],
});
