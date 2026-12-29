export default defineShard({
	strategy: async () => {
		const { value } = await Anthelion.ky
			.post(
				'https://svc-drcn.developer.huawei.com/community/servlet/consumer/cn/documentPortal/getDocumentById',
				{
					json: {
						objectId: 'quickapp-ide-download-0000001101172926',
						version: '',
						catalogName: 'Tools-Library',
						language: 'cn',
					},
				},
			)
			.json<{ value: { content: { content: string } } }>();
		const {
			groups: [link, version],
		} = Anthelion.match(
			value.content.content,
			/href="([^"]*QuickAppIDE-V(\d+\.\d+\.\d+)[^"]*Win64[^"]*)"/i,
		);

		return { version, data: { links: [link.replaceAll('&amp;', '&')] } };
	},
	urls: ({ data: { links } }) => links,
});
