export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lootwitch',
		repo: 'HopsMD',
	},
	urls: [
		'https://github.com/lootwitch/HopsMD/releases/download/v{version}/HopsMD_{version}_x64-setup.exe',
		'https://github.com/lootwitch/HopsMD/releases/download/v{version}/HopsMD_{version}_x64_en-US.msi',
	],
});
