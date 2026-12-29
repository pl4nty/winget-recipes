export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sanford',
		repo: 'lsmd',
	},
	urls: [
		'https://github.com/sanford/lsmd/releases/download/v{version}/lsmd-windows-x64.zip',
	],
});
