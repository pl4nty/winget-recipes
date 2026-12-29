export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://v.qq.com/download.html').text();
		const {
			groups: [script],
		} = Anthelion.match(page, /src="([^"]*\/index-(?!legacy)[^"]*\.js)"/);
		const code = await Anthelion.ky(new URL(script, 'https://v.qq.com').href).text();
		const {
			groups: [key],
		} = Anthelion.match(code, /schemaid:"downloadpage_config",schemakey:"([^"]+)"/);
		const { data } = await Anthelion.ky(
			`https://cache.wuji.qq.com/x/api/wuji_cache/object?appid=vqqcom&schemaid=downloadpage_config&schemakey=${key}`,
		).json<{ data: Array<{ app: string; version: string; downloadLink: string }> }>();
		const release = data.find(({ app }) => app === 'Windows')!;

		return {
			version: release.version,
			data: { links: [release.downloadLink.replace('//dldir1.qq.com/', '//dldir1v6.qq.com/')] },
		};
	},
	urls: ({ data: { links } }) => links,
});
