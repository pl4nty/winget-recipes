export default defineShard({
	strategy: async () => {
		const files = await Promise.all(
			[16, 9905].map(async (id) => {
				const page = await Anthelion.ky(
					`https://www.microsoft.com/en-us/download/details.aspx?id=${id}`,
				).text();
				const {
					groups: [link, version],
				} = Anthelion.match(page, /"url":"(https:[^"]+-V(\d+(?:\.\d+)+)\.exe)"/);
				return { link, version };
			}),
		);

		return { version: files[1]!.version, data: { links: files.map(({ link }) => link) } };
	},
	urls: ({ data: { links } }) => links,
});
