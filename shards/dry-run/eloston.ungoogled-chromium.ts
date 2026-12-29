export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^ungoogled-chromium_(\d+(?:\.\d+)+)-[\d.]+_installer_x86\.exe$/im,
		).groups[0],
	github: {
		owner: 'ungoogled-software',
		repo: 'ungoogled-chromium-windows',
		method: 'api-latest',
		assetRegex:
			/^(?:ungoogled-chromium_[\d.]+-[\d.]+_installer_arm64\.exe|ungoogled-chromium_[\d.]+-[\d.]+_installer_x64\.exe|ungoogled-chromium_[\d.]+-[\d.]+_installer_x86\.exe|ungoogled-chromium_[\d.]+-[\d.]+_windows_arm64\.zip|ungoogled-chromium_[\d.]+-[\d.]+_windows_x64\.zip|ungoogled-chromium_[\d.]+-[\d.]+_windows_x86\.zip)$/i,
	},
});
