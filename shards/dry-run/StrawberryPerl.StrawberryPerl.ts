export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^strawberry-perl-(\d+(?:\.\d+)+)-64bit\.msi$/im,
		).groups[0],
	github: {
		owner: 'StrawberryPerl',
		repo: 'Perl-Dist-Strawberry',
		method: 'api-latest',
		assetRegex: /^strawberry-perl-[\d.]+-64bit\.msi$/i,
	},
});
