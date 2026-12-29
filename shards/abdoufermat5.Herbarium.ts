export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'abdoufermat5',
		repo: 'herbarium',
	},
	urls: [
		'https://github.com/abdoufermat5/herbarium/releases/download/v{version}/herbarium_{version}_x64-setup.exe',
		'https://github.com/abdoufermat5/herbarium/releases/download/v{version}/herbarium_{version}_x64_en-US.msi',
	],
});
