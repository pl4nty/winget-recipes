export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nubulizer',
		repo: 'Command-Dictate-App',
		method: 'api-sort',
		assetRegex: /^CommandDictateFree.*\.exe$/i,
	},
});
