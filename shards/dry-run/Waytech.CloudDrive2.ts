export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'cloud-fs',
		repo: 'cloud-fs.github.io',
		method: 'api-latest',
		assetRegex: /^(?:CloudDrive\d+Setup-Arm64-[\d.]+\.exe|CloudDrive\d+Setup-X64-[\d.]+\.exe)$/i,
	},
});
