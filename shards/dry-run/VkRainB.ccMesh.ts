export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VkRainB',
		repo: 'ccMesh',
	},
	urls: [
		'https://github.com/VkRainB/ccMesh/releases/download/v{version}/ccMesh_{version}_x64-setup.exe',
		'https://github.com/VkRainB/ccMesh/releases/download/v{version}/ccMesh_{version}_x64_en-US.msi',
	],
});
