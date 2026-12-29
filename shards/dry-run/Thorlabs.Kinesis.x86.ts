export default defineShard({
	strategy: async () => {
		const query = async (text: string) =>
			(
				await Anthelion.ky
					.post('https://www.thorlabs.com/graphql', { json: { query: text } })
					.json<{ data: any }>()
			).data;
		const { slugInfo } = await query(
			'query { slugInfo(slug: "software-pages/Motion_Control", cultureName: "en-US", storeId: "Thorlabs-Website") { entityInfo { id } } }',
		);
		const { page } = await query(
			`query { page(storeId: "Thorlabs-Website", id: "${slugInfo.entityInfo.id}", cultureName: "en-US") { content } }`,
		);
		const sections = JSON.parse(page.content)
			.tabs.find((tab: any) => tab.contentLink.expanded.name === 'Kinesis Software')
			.contentLink.expanded.sections.map((section: any) => section.contentLink.expanded);
		const links = [
			/^Kinesis 32-Bit Software for 32-Bit/,
			/^Kinesis 32-Bit Software for 64-Bit/,
		].map(
			(name) =>
				sections
					.find((section: any) => name.test(section.name))
					.download.url.replace(
						'thin01mstroc282prod.dxcloud.episerver.net',
						'media.thorlabs.com',
					) as string,
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
