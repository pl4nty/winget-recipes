export default defineShard({
	strategy: async () => {
		const releases = await Anthelion.ky(
			'https://julialang-s3.julialang.org/bin/versions.json',
		).json<
			Record<
				string,
				{
					stable: boolean;
					files: Array<{ os: string; arch: string; kind: string; extension: string; url: string }>;
				}
			>
		>();
		const [version] = Object.keys(releases)
			.filter((key) => releases[key]!.stable)
			.sort((a, b) => Bun.semver.order(b, a));
		const links = releases[version!]!.files.filter(
			({ os, extension }) => os === 'winnt' && extension === 'exe',
		).map(({ url }) => url);

		return { version: version!, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
