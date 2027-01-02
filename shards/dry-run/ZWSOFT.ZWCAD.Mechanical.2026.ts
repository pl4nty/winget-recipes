export default defineShard({
	strategy: async () => {
		const body = new URLSearchParams({ environment: 'pc', system: 'Windows', page: '1' });
		const { data } = await Anthelion.ky
			.post('https://www.zwsoft.cn/index.php?g=Api&m=Common&a=getDownloadCenterProduct', { body })
			.json<{ data: Array<{ title: string; download: Array<{ name: string; url: string }> }> }>();
		const product = data.find(({ title }) => title === '中望机械CAD 2026')!;
		const page = await Anthelion.ky(product.download[0]!.url).text();
		const {
			groups: [path],
		} = Anthelion.match(page, /https:\/\/download\.zwsoft\.cn\/\d+\/[a-zA-Z0-9]+([^"]+)/);
		const link = `https://upgrade-online.zwsoft.cn${path}`;

		return { version: link, data: { links: [link] } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
