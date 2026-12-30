export default defineShard({
	strategy: async () => {
		const list = (path: string) =>
			fetch(`https://artifacts.videolan.org/vlc/${path}`).then((response) => response.text());
		const files = await Promise.all(
			['win64', 'win64-arm', 'win32'].map(async (arch) => {
				const folder = `nightly-${arch}-llvm`;
				const {
					groups: [build],
				} = Anthelion.match(await list(`${folder}/`), /href="(\d{8}-\d{4})\/"/);
				const {
					groups: [name, version],
				} = Anthelion.match(
					await list(`${folder}/${build}/`),
					/href="(vlc-(\d+(?:\.\d+)+)-dev-[^"]+)\.msi"/,
				);
				return { version, url: `https://artifacts.videolan.org/vlc/${folder}/${build}/${name}` };
			}),
		);

		return {
			version: files[0]!.version,
			data: { links: files.flatMap(({ url }) => [`${url}.msi`, `${url}.zip`]) },
		};
	},
	urls: ({ data: { links } }) => links,
});
