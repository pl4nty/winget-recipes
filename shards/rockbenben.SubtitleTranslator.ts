export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rockbenben',
		repo: 'subtitle-translator',
	},
	urls: [
		'https://github.com/rockbenben/subtitle-translator/releases/download/v{version}/SubtitleTranslator_{version}_x64_setup.exe',
	],
});
