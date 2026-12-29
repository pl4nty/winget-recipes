export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.ky
			.post('https://lecloud-pc.lenovo.com/omsapi/v1/pc/upgradecheck', {
				json: {
					uuid: crypto.randomUUID(),
					pkg: 'lecloud.pc',
					versionName: '0',
					chid: 'PimWebPortal',
					evt: 1,
				},
			})
			.json<{ data: { dldUrl: string } }>();

		return { version: data.dldUrl, data: { links: [data.dldUrl] } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
