export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Maplespe',
		repo: 'DWMBlurGlass',
		tagRegex: /r$/,
	},
	urls: [
		'https://github.com/Maplespe/DWMBlurGlass/releases/download/{github.rawTag}/DWMBlurGlass_{version}_x64.zip',
	],
});
