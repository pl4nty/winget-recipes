export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^MorphicEnterpriseSetup-v(\d+(?:\.\d+)+)-arm64\.msi$/im,
		).groups[0],
	github: {
		owner: 'raisingthefloor',
		repo: 'morphic-windows',
		method: 'api-latest',
		assetRegex:
			/^(?:MorphicEnterpriseSetup-v[\d.]+-arm64\.msi|MorphicEnterpriseSetup-v[\d.]+-x64\.msi|MorphicEnterpriseSetup-v[\d.]+-x86\.msi|MorphicSetup-v[\d.]+-arm64\.msi|MorphicSetup-v[\d.]+-x64\.msi|MorphicSetup-v[\d.]+-x86\.msi)$/i,
	},
});
