export default defineShard({
	strategy: async () => {
		const releases = await Promise.all(
			[2099065, 2098963, 2099066].map((id) =>
				Anthelion.ky(`https://go.microsoft.com/fwlink/?linkid=${id}`).json<{
					version: string;
					url: string;
				}>(),
			),
		);

		return { version: releases[1]!.version, data: { links: releases.map(({ url }) => url) } };
	},
	urls: ({ data: { links } }) => links,
});
