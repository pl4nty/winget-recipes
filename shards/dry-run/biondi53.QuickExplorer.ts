export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'biondi53',
		repo: 'Quick-Explorer',
	},
	urls: [
		'https://github.com/biondi53/Quick-Explorer/releases/download/v{version}/Quick.Explorer_{version}_x64_en-US.msi',
	],
});
