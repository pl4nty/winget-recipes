export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'spicylyrics',
		repo: 'ttml-tool',
	},
	urls: [
		'https://github.com/spicylyrics/ttml-tool/releases/download/v{version}/AMLL.TTML.Tool_{version}_x64_en-US.msi',
		'https://github.com/spicylyrics/ttml-tool/releases/download/v{version}/AMLL.TTML.Tool_{version}_x64-setup.exe',
	],
});
