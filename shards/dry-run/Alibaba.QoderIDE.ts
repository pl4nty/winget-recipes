export default defineShard({
	strategy: async () => {
		const links = await Promise.all(
			['win32-x64-user', 'win32-x64'].map(
				async (platform) =>
					(
						await Anthelion.ky(
							`https://center.qoder.sh/algo/api/update/${platform}/stable/latest`,
						).json<{ url: string }>()
					).url,
			),
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
