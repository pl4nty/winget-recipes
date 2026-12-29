export default defineShard({
	strategy: async () => {
		const { files } = await Anthelion.ky(
			'https://raw.githubusercontent.com/slproweb/opensslhashes/master/win32_openssl_hashes.json',
		).json<{ files: Record<string, { basever: string; light: boolean; url: string }> }>();
		const releases = Object.values(files).filter(
			({ light, url }) => light === false && /\.(?:exe|msi)$/.test(url),
		);
		const version = releases
			.map(({ basever }) => basever)
			.sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))[0]!;

		return {
			version,
			data: { links: releases.filter(({ basever }) => basever === version).map(({ url }) => url) },
		};
	},
	urls: ({ data: { links } }) => links,
});
