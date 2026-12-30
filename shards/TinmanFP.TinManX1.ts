export default defineShard({
	strategy: 'github-release',
	version: { source: 'product' },
	github: {
		owner: 'Tinman-FP',
		repo: 'TinManX1',
		method: 'api-latest',
		assetRegex:
			/^(?:TinManX1_Windows_Installer_V[\d.]+_x64\.exe|TinManX1_Windows_Installer_V[\d.]+_arm64\.exe)$/,
	},
});
