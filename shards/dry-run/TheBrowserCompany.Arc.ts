export default defineShard({
	strategy: async () => {
		const releases = await Promise.all(
			['Arc', 'Arc.arm64'].map(async (name) => {
				const feed = await Anthelion.ky(
					`https://releases.arc.net/windows/prod/${name}.appinstaller`,
				).text();
				return {
					version: Anthelion.match(feed, /<MainPackage[^>]*Version="([\d.]+)"/).groups[0],
					link: Anthelion.match(feed, /<MainPackage[^>]*Uri="([^"]+)"/).groups[0],
				};
			}),
		);
		if (releases[0]!.version !== releases[1]!.version)
			throw new Error('The x64 and arm64 versions differ');

		return { version: releases[0]!.version, data: { links: releases.map(({ link }) => link) } };
	},
	urls: ({ data: { links } }) => links,
});
