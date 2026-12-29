export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^openSUSE-Tumbleweed-\d+-WSL\.aarch64-(\d+(?:\.\d+)+)-Build[\d.]+\.appx$/im,
		).groups[0],
	github: {
		owner: 'openSUSE',
		repo: 'WSL-instarball',
		method: 'api-latest',
		assetRegex: /^openSUSE-Tumbleweed-\d+-WSL\.aarch64-[\d.]+-Build[\d.]+\.appx$/i,
	},
});
