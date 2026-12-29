export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky(
			'https://www.snowflake.com/content/snowflake-site/global/en/developers/downloads/snowsql.model.json',
		).text();
		const latest = [...page.matchAll(/https:[^"\s]*?snowsql-(\d+\.\d+\.\d+)-windows_x86_64\.msi/gi)]
			.sort((a, b) => Anthelion.compareVersions(a[1]!, b[1]!))
			.at(-1);
		if (!latest) throw new Error('No SnowSQL installer found');

		return { version: latest[1]!, data: { url: latest[0] } };
	},
	urls: ({ data: { url } }) => [url],
});
