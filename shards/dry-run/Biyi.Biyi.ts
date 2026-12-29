export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^beyondtranslate-(\d+(?:\.\d+)+\+\d+)-windows-setup\.exe$/im,
		).groups[0],
	github: {
		owner: 'beyondtranslate',
		repo: 'beyondtranslate-ce',
		method: 'api-latest',
		assetRegex: /^beyondtranslate-[\d.]+\+\d+-windows-setup\.exe$/i,
	},
});
