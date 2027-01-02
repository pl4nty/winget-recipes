export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky(
			'https://www.mathworks.com/products/compiler/matlab-runtime.html',
		).text();
		const {
			groups: [url, year, half],
		} = Anthelion.match(
			page,
			/(https:\/\/ssd\.mathworks\.com\/supportfiles\/downloads\/R20(\d+)([ab])\/[^"]+_win64\.zip)/,
			'No Windows runtime found',
		);

		return { version: `${year}.${half === 'a' ? 1 : 2}`, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
