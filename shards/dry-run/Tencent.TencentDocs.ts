export default defineShard({
	strategy: async () => {
		const { config } = await Anthelion.ky
			.post('https://docs.qq.com/rainbow/config.v2.ConfigService/PullConfigReq', {
				json: {
					pull_item: {
						app_id: 'e4099bf9-f579-4233-9a15-6625a48bcb56',
						group: 'Prod.Common.AutoUpdate',
						envName: 'Default',
					},
				},
			})
			.json<{
				config: {
					items: Array<{ group: string; key_values: Array<{ key: string; value: string }> }>;
				};
			}>();
		const { value } = config.items
			.find(({ group }) => group === 'Prod.Common.AutoUpdate')!
			.key_values.find(({ key }) => key === 'app.yaml')!;
		const {
			groups: [version],
		} = Anthelion.match(value, /['"]?30001['"]?:\s*['"]?([\d.]+)/);

		return {
			version,
			data: {
				links: ['x86_64', 'arm64'].map(
					(arch) =>
						`https://docs.qq.com/api/package/get?channel_id=30001&version_id=latest&package_name=TencentDocs-${arch}.exe`,
				),
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
