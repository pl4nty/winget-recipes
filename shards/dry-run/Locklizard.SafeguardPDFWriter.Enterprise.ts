export default defineShard({
	strategy: async () => {
		const {
			groups: [name],
		} = Anthelion.match(
			await Anthelion.ky('https://www.locklizard.com/download_pdf_writers/').text(),
			/(SafeguardPDFWriter_Enterprise_v\d+\.exe)/i,
		);
		const url = `https://downloads.locklizard.com/${name}`;
		const { versions } = await Anthelion.komac.analyzeInstaller(url);
		const found = versions.product;
		const {
			groups: [version],
		} = Anthelion.match(found, /^(\d+\.\d+\.\d+)/, `No version in ${url}`);

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
