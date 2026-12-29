export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^jitsi-(\d+(?:\.\d+)+)-x64\.msi$/im,
		).groups[0],
	github: {
		owner: 'jitsi',
		repo: 'jitsi',
		method: 'api-latest',
		assetRegex: /^(?:jitsi-[\d.]+-x64\.msi|jitsi-[\d.]+-x86\.msi)$/i,
	},
});
