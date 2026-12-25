export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QuintinShaw',
		repo: 'openasr',
		tagRegex: /^desktop\-v/,
		method: 'api-sort',
		assetRegex: /^(?:OpenASR\-Desktop\-\d+\.\d+\.\d+\-x64\-setup\.exe)$/i,
	},
});
