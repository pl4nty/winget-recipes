export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'loomd',
		repo: 'loom',
	},
	urls: [
		'https://github.com/loomd/loom/releases/download/v{version}/Loom_{version}_x64-setup.exe',
	],
});
