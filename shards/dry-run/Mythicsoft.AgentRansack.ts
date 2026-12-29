export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://www.mythicsoft.com/agentransack/download/').text();
		const links = ['x86', 'x64'].map(
			(arch) =>
				new URL(
					Anthelion.match(page, new RegExp(`href="([^"]*agentransack_${arch}_msi_\\d+\\.zip)"`))
						.groups[0],
					'https://www.mythicsoft.com',
				).href,
		);

		return { version: links[1]!, data: { links } };
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
