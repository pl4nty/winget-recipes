export default defineShard({
	strategy: async () => {
		const {
			releases: [release],
		} = await Anthelion.ky(
			'https://builds.dotnet.microsoft.com/dotnet/release-metadata/11.0/releases.json',
		).json<{
			releases: Array<
				Record<string, { version: string; files: Array<{ name: string; url: string }> }>
			>;
		}>();
		const { version, files } = release!['aspnetcore-runtime']!;

		return {
			version,
			data: {
				links: files
					.filter(({ name }) => /^aspnetcore-runtime-win(?:-\w+)?\.exe$/.test(name))
					.map(({ url }) => url),
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
