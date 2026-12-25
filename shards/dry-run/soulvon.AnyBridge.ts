export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'soulvon',
		repo: 'AnyBridge',
	},
	urls: [
		'https://github.com/soulvon/AnyBridge/releases/download/v{version}/AnyBridge_{version}_x64-setup.exe',
		'https://github.com/soulvon/AnyBridge/releases/download/v{version}/AnyBridge_{version}_x64_en-US.msi',
	],
});
