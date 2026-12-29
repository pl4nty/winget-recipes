export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^Anthropic-Proxy-RS-Win-(\d+(?:\.\d+)+)-Setup\.exe$/im,
		).groups[0],
	github: {
		owner: 'silviuk',
		repo: 'Anthropic-Proxy-RS-Win',
		method: 'api-list',
		tagRegex: /^windows-v/,
		perPage: 100,
		assetRegex: /^Anthropic-Proxy-RS-Win-[\d.]+-Setup\.exe$/i,
	},
});
