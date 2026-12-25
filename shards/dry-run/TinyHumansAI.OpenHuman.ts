export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tinyhumansai',
		repo: 'openhuman',
	},
	urls: [
		'https://github.com/tinyhumansai/openhuman/releases/download/v{version}/OpenHuman_{version}_x64-setup.exe',
		'https://github.com/tinyhumansai/openhuman/releases/download/v{version}/OpenHuman_{version}_x64_en-US.msi',
	],
});
