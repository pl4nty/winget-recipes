export default defineShard({
	strategy: async () => {
		const installed = '11.2.0.303';
		const { config } = await Anthelion.ky
			.post(
				'https://conf-drcn.cloud.dbankcloud.cn/configserver/v1/hicloud/configs/HiCloudPCUpgradeConfig',
				{
					headers: { Authorization: 'Ojpjb20uaHVhd2VpLmNsb3VkLnBjOjo=', 'x-hw-auth-version': '1' },
					json: {
						client: {
							app: { id: '100823621', version: installed },
							device: { osVersion: '10.0.22000.0' },
						},
					},
				},
			)
			.json<{ config: { content: string } }>();
		const { configurations } = JSON.parse(config.content) as {
			configurations: { version: string; fileInfo: Array<{ type: number; url: string }> };
		};
		const file = configurations.fileInfo.find(({ type }) => type === 2);
		if (!file) throw new Error('No installer');

		return { version: configurations.version, data: { links: [file.url] } };
	},
	urls: ({ data: { links } }) => links,
});
