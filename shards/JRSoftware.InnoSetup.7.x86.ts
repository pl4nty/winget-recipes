export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^innosetup-(7(?:\.\d+)+)-x86\.exe$/im,
		).groups[0],
	github: {
		owner: 'jrsoftware',
		repo: 'issrc',
		method: 'api-list',
		tagRegex: /^is-(?=7(?:_\d+)+$)/,
		perPage: 100,
		assetRegex: /^innosetup-[\d.]+-x86\.exe$/i,
	},
});
