export default defineShard({
	strategy: async () => {
		const releases = await Promise.all(
			['user', 'system'].map((scope) =>
				Anthelion.ky(`https://www.codebuddy.ai/v2/update?platform=ide-win32-x64-${scope}`).json<{
					productVersion: string;
					url: string;
				}>(),
			),
		);

		return {
			version: releases[0]!.productVersion,
			data: { links: releases.map(({ url }) => url) },
		};
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
