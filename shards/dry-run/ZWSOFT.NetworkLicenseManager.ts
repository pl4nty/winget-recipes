export default defineShard({
	strategy: async () => {
		const body = new URLSearchParams({ environment: 'pc', system: 'Windows', page: '1' });
		const { data } = await Anthelion.ky
			.post('https://www.zwsoft.cn/index.php?g=Api&m=Common&a=getDownloadCenterProduct', { body })
			.json<{ data: Array<{ title: string; download: Array<{ name: string; url: string }> }> }>();
		const product = data.find(({ title }) => title === '网络服务套件')!;
		const page = await Anthelion.ky(
			product.download.find(({ name }) => name.includes('64位'))!.url,
		).text();
		const {
			groups: [path],
		} = Anthelion.match(page, /https:\/\/download\.zwsoft\.cn\/\d+\/[a-zA-Z0-9]+([^"]+)/);
		const link = `https://upgrade-online.zwsoft.cn${path}`;

		return {
			version: Anthelion.match(link, /_(\d+(?:\.\d+)+)_/).groups[0],
			data: { links: [link] },
		};
	},
	urls: ({ data: { links } }) => links,
});
