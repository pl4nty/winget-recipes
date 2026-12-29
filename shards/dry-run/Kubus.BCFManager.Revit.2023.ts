export default defineShard({
	strategy: async () => {
		const response = await fetch('https://www.bimcollab.com/download/BCFM/WIN/MSI/RVT2023/', {
			method: 'HEAD',
			redirect: 'manual',
		});
		const link = response.headers.get('location') ?? '';
		const {
			groups: [release, build],
		} = Anthelion.match(decodeURIComponent(link), /(\d+\.\d+) build (\d+)/);

		return { version: `${release}.${build}`, data: { links: [link] } };
	},
	urls: ({ data: { links } }) => links,
});
