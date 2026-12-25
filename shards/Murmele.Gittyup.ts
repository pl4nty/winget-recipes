export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Murmele',
		repo: 'Gittyup',
		method: 'api-sort',
		tagRegex: /^gittyup_v/,
		assetRegex: /^Gittyup-win(?:32|64)-[\d.]+\.exe$/i,
	},
});
