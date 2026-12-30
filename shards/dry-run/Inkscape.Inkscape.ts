export default defineShard({
	strategy: async () => {
		const read = (path: string) => Anthelion.ky(`https://inkscape.org${path}`).text();
		const {
			groups: [version],
		} = Anthelion.match(
			await read('/release/'),
			/\/release\/inkscape-(\d+(?:\.\d+)+)\//,
			'No Inkscape release found',
		);
		const files = await Promise.all(
			['64-bit/msi', 'arm64/msi', '64-bit/exe'].map(async (path) => {
				const { groups } = Anthelion.match(
					await read(`/release/inkscape-${version}/windows/${path}/dl/`),
					/url=\/gallery\/item\/\d+\/([^"]+)"/,
					`No download for ${path}`,
				);
				const url = `https://media.inkscape.org/dl/resources/file/${groups[0]}`;

				// The arm64 MSI says x64 in its package data, but the programs in it are arm64
				return path.startsWith('arm64')
					? { url, overrides: { Architecture: 'arm64' as const } }
					: url;
			}),
		);

		return { version, data: { files } };
	},
	urls: ({ data: { files } }) => files,
});
