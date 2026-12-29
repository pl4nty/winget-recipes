export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.ky
			.post('https://jprx.m.qq.com/data/4066/forward', { json: { system_type: 'win' } })
			.json<{ data: { resp: { data: { version_code: string; download_url: string } } } }>();

		return { version: data.resp.data.version_code, data: { links: [data.resp.data.download_url] } };
	},
	urls: ({ data: { links } }) => links,
});
