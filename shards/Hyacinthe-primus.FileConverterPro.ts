export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Hyacinthe-primus',
		repo: 'File-Converter-Pro',
	},
	urls: [
		'https://github.com/Hyacinthe-primus/File-Converter-Pro/releases/download/v{version}/FileConverterPro_Setup_v{version}.exe',
	],
});
