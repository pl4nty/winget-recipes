export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.ky
			.post(
				'https://api.welink.huaweicloud.com/mcloud/mag/ProxyForText/pc/appstore_appservice/api/cloudlink/patch/free/check/version/pc/1',
				{
					json: { appId: 'com.huawei.cloud.welink', weDevice: '5', weOs: '10', weVCode: 483 },
				},
			)
			.json<{ data: { versionName: string; updateUrl: string } }>();

		return { version: data.versionName, data: { links: [data.updateUrl] } };
	},
	urls: ({ data: { links } }) => links,
});
