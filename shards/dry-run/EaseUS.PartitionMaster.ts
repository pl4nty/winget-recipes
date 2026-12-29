export default defineShard({
	strategy: async () => {
		const body = new URLSearchParams({ exeNumber: '100000', pid: '5', version: 'free' });
		const { data } = await Anthelion.ky
			.post('https://download.easeus.com/api2/index.php/Apicp/Drwdl202004/index/', { body })
			.json<{ data: { curNum: string; download: string } }>();

		return { version: data.curNum.replace('.', ''), data: { links: [data.download] } };
	},
	urls: ({ data: { links } }) => links,
});
