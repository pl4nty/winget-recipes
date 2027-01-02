export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chris-mclennan',
		repo: 'tmnl',
		method: 'api-latest',
		assetRegex: /^tmnl-rs-x86_64-pc-windows-msvc\.msi$/,
	},
});
