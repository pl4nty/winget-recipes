export default defineShard({
	strategy: async () => {
		const {
			groups: [name],
		} = Anthelion.match(
			await Anthelion.ky('https://www.millisecond.com/download').text(),
			/(https?:[^"'\s<>]*?\/7\/[^"'\s<>]*?Inquisit_\d+\.exe)/i,
		);
		const url = `${name}`;
		const { versions } = await Anthelion.komac.analyzeInstaller(url);
		const found = versions.product;
		const {
			groups: [version],
		} = Anthelion.match(found, /^(\d+\.\d+\.\d+)/, `No version in ${url}`);

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
