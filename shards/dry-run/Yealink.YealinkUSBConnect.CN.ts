export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.ky
			.post('https://update.ylcloud.com/yiot-manager/api/v1/external/software/checkVersion', {
				json: {
					appId: '72bbc75337eb4930ad93a5e13e5798d1',
					clientId: 'H-YUC-00155d31bc02',
					clientType: 'software',
					clientModel: 'Yealink-USB-Connect',
					clientPlatform: 'windows',
				},
			})
			.json<{ data: { version: string; file: { url: string } } }>();

		return { version: data.version, data: { links: [data.file.url] } };
	},
	urls: ({ data: { links } }) => links,
});
