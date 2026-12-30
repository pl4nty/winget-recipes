export default defineShard({
	strategy: async () => {
		const response = await fetch('https://edgeupdates.microsoft.com/api/products');
		const products = (await response.json()) as {
			Product: string;
			Releases: { Platform: string; Architecture: string; ProductVersion: string }[];
		}[];
		const release = products
			.find((product) => product.Product === 'Canary')
			?.Releases.find((item) => item.Platform === 'Windows' && item.Architecture === 'x64');
		if (!release) throw new Error('No Canary release for Windows x64');

		return { version: release.ProductVersion };
	},
	urls: [
		{
			url: 'https://c2rsetup.edog.officeapps.live.com/c2r/downloadEdge.aspx?platform=X86&source=EdgeInsiderPage&Channel=Canary&language=en-US&brand=M103',
			overrides: { Architecture: 'x64' },
		},
	],
});
