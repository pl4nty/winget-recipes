export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'diodeme',
		repo: 'Gold-Band',
	},
	urls: [
		'https://github.com/diodeme/Gold-Band/releases/download/v{version}/Gold.Band_{version}_x64-setup.exe',
		'https://github.com/diodeme/Gold-Band/releases/download/v{version}/Gold.Band_{version}_x64_en-US.msi',
	],
});
