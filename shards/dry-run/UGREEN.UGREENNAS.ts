export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.ky
			.post('https://cloud.ugreengroup.com/api/system/v1/softVer/latest', {
				json: { appNo: 'com.ugreenNas.win' },
			})
			.json<{ data: { verName: string; pkgUrl: string } }>();

		return { version: data.verName.replace(/^v/i, ''), data: { links: [data.pkgUrl] } };
	},
	urls: ({ data: { links } }) => links,
});
