export default defineShard({
	strategy: async () => {
		const body = new URLSearchParams({
			sign: '09001000000000w72000000000000100000000000000100101010000000250000000200b0000000001000',
			serviceType: '39',
			json: '[{"pkgName":"AppGallery"}]',
			method: 'client.pcupdate',
		});
		const { onlineApps } = await Anthelion.ky
			.post('https://stores1.hispace.hicloud.com/hwmarket/api/clientApi', { body })
			.json<{ onlineApps: Array<{ package: string; versionName: string; downurl: string }> }>();
		const app = onlineApps.find((entry) => entry.package === 'AppGallery');
		if (!app) throw new Error('AppGallery is not listed');

		return { version: app.versionName, data: { links: [app.downurl] } };
	},
	urls: ({ data: { links } }) => links,
});
