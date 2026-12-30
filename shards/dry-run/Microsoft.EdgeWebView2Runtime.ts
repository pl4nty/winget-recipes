export default defineShard({
	strategy: async () => {
		const response = await fetch('https://edgeupdates.microsoft.com/api/products');
		const products = (await response.json()) as {
			Product: string;
			Releases: { Platform: string; Architecture: string; ProductVersion: string }[];
		}[];
		const release = products
			.find((product) => product.Product === 'Stable')
			?.Releases.find((item) => item.Platform === 'Windows' && item.Architecture === 'x64');
		if (!release) throw new Error('No stable release for Windows x64');

		const links = await Promise.all(
			['2099617', '2124701', '2099616'].map(async (id) => {
				const redirect = await fetch(`https://go.microsoft.com/fwlink/?linkid=${id}`, {
					redirect: 'manual',
				});
				const location = redirect.headers.get('location');
				if (!location) throw new Error(`No redirect for link ${id}`);
				return location;
			}),
		);

		return { version: release.ProductVersion, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
