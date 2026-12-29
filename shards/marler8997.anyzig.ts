export default defineShard({
	strategy: 'github-release',
	version: ({ github }) => Anthelion.match(github.rawTag, /^v(\d+)_(\d+)_(\d+)$/).groups.join('.'),
	github: {
		owner: 'marler8997',
		repo: 'anyzig',
		method: 'api-latest',
		assetRegex:
			/^(?:anyzig-aarch64-windows\.zip|anyzig-x86-windows\.zip|anyzig-x86_64-windows\.zip)$/i,
	},
});
