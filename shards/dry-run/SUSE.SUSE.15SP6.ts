export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^SUSE-Linux-Enterprise-15-SP6-15\.6-WSL\.x86_64-(\d+(?:\.\d+)+)-Build[\d.]+\.appx$/im,
		).groups[0],
	github: {
		owner: 'SUSE',
		repo: 'WSL-instarball',
		method: 'api-latest',
		assetRegex: /^SUSE-Linux-Enterprise-15-SP6-15\.6-WSL\.x86_64-[\d.]+-Build[\d.]+\.appx$/i,
	},
});
