export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lexandro',
		repo: 'mdedit',
	},
	urls: [
		'https://github.com/lexandro/mdedit/releases/download/{github.rawTag}/mdedit_{version}_x64_en-US.msi',
	],
});
