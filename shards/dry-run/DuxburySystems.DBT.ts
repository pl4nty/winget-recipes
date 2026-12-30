export default defineShard({
	version: { source: 'display' },
	strategy: async () => {
		const root = 'https://www.duxburysystems.org/downloads/';
		const newest = async (path: string, regex: RegExp) => {
			const page = await Anthelion.ky(root + path).text();
			const found = [...page.matchAll(regex)].map(([, value]) => value!);

			return found.sort(Anthelion.compareVersions).at(-1)!;
		};
		const release = await newest('', /href="dbt_(\d+\.\d+)\/"/g);
		const file = await newest(`dbt_${release}/`, /href="dbt-(\d+(?:sr\d+)?)\.msi"/g);

		return { version: file, data: { release } };
	},
	urls: ['https://www.duxburysystems.org/downloads/dbt_{data.release}/dbt-{version}.msi'],
});
