export default defineShard({
	strategy: async () => {
		const { biz } = await Anthelion.ky
			.post('https://tongchuan.iflyrec.com/UpdateService/v1/updates/hardware/deltaPatch/check', {
				json: { clientVersion: '3.0.1374', deviceType: 'WinOS', platform: 7 },
			})
			.json<{ biz: { downloadUrl: string } }>();
		const {
			groups: [version],
		} = Anthelion.match(biz.downloadUrl, /_(\d+\.\d+\.\d+)[_.]/);

		return { version, data: { links: [biz.downloadUrl] } };
	},
	urls: ({ data: { links } }) => links,
});
