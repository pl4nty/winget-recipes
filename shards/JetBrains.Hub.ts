export default defineShard({
	strategy: async () => {
		const { HB: releases } = await Anthelion.ky(
			'https://data.services.jetbrains.com/products/releases?code=HB&type=release',
		).json<{
			HB: {
				version: string;
				build: string;
				downloads: Record<string, { link: string } | undefined>;
			}[];
		}>();
		const { version, build, downloads } = releases.find(({ downloads }) => downloads.windows)!;
		return { version: `${version.slice(2)}.${build}`, data: { link: downloads.windows!.link } };
	},
	urls: [{ url: '{data.link}', overrides: { Architecture: 'x64' } }],
});
