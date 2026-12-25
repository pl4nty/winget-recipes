export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'handruin',
		repo: 'spdif-ka',
		tagRegex: /\.0$/,
	},
	urls: ['https://github.com/handruin/spdif-ka/releases/download/{github.rawTag}/SPDIFKA.exe'],
});
