export default defineShard({
	strategy: async () => {
		const files = (
			await Promise.all(
				['', 'x64', 'arm64'].map((folder) =>
					Anthelion.ky(`https://api.github.com/repos/nyam1003/imagine/contents/${folder}`).json<
						Array<{ name: string; download_url: string }>
					>(),
				),
			)
		)
			.flat()
			.flatMap(({ name, download_url }) => {
				const version = /^Imagine_(\d+\.\d+\.\d+)_(?:x64_|arm64_)?Unicode_Full\.exe$/.exec(
					name,
				)?.[1];
				return version ? [{ version, link: download_url }] : [];
			});
		const version = files
			.map((file) => file.version)
			.sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))[0]!;

		return {
			version,
			data: { links: files.filter((file) => file.version === version).map(({ link }) => link) },
		};
	},
	urls: ({ data: { links } }) => links,
});
