export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^innosetup-(\d+(?:\.\d+)+)-x86\.exe$/im,
		).groups[0],
	github: {
		owner: 'jrsoftware',
		repo: 'issrc',
		method: 'api-latest',
		assetRegex: /^innosetup-[\d.]+-x86\.exe$/i,
	},
});
