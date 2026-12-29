export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky(
			'https://www.cryptotech.com.pl/pomoc-techniczna/oprogramowanie/',
		).text();
		const [x86, x64] = [32, 64].map((bits) => {
			const section = page.slice(page.indexOf(`CryptoCard Suite Graphite (${bits}bit MSI)`));
			return Anthelion.match(section, /wersja (\d+(?:\.\d+)+)[^]*?data-package='(\d+)'/).groups;
		});

		return {
			version: x64![0],
			data: { links: [x86!, x64!].map(([, id]) => `https://www.cryptotech.com.pl/?wpdmdl=${id}`) },
		};
	},
	urls: ({ data: { links } }) => links,
});
