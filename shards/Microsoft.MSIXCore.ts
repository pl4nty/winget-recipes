export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'microsoft',
			repo: 'msix-packaging',
			useLatestEndpoint: true,
		});

		return { version: { source: 'display' }, data: { release } };
	},
	urls: ({ data: { release } }) =>
		release.assets
			.filter(({ name }) => /^(?:msixmgr\.zip|msixmgrSetup-[\d.]+-x(?:64|86)\.msi)$/.test(name))
			.flatMap(({ name, browser_download_url: url }) =>
				name === 'msixmgr.zip'
					? (['x64', 'x86'] as const).map((architecture) => ({
							url,
							overrides: { Architecture: architecture },
							nestedInstallerMatches: [`${architecture}\\msixmgr.exe`],
						}))
					: [url],
			),
});
