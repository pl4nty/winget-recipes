const architectures = { x86: 'x86', arm64: 'arm64', x64: 'amd64' } as const;

// The Remote Tools are not rebuilt for every Visual Studio update, so the channel version can be newer than
// the installer. Its ProductVersion (18.0.12510.0) holds the build number, and the release it shipped with
// is the first Stable release with that build number or a higher one (18.13.1 is 12511.8).
export default defineShard({
	strategy: async () => {
		const installers = await Promise.all(
			Object.entries(architectures).map(async ([architecture, name]) => {
				const { url } = await fetch(`https://aka.ms/vs/18/release/RemoteTools.${name}ret.enu.exe`, {
					method: 'HEAD',
				});
				return { url, overrides: { Architecture: architecture as keyof typeof architectures } };
			}),
		);

		const { versions } = await Anthelion.komac.analyzeInstaller(installers[0]!);
		const build = Number(versions.product?.split('.')[2]);
		if (!build) throw new Error('No product version in the Remote Tools installer');

		const history = await fetch(
			'https://learn.microsoft.com/en-us/visualstudio/releases/2026/release-history',
		);
		const release = [
			...(await history.text()).matchAll(
				/<td>Stable<\/td>\s*<td>(18\.\d+\.\d+)<\/td>(?:(?!<\/tr>)[\s\S])*?<td>(\d+)\.\d+<\/td>\s*<\/tr>/g,
			),
		]
			.map(([, version, number]) => ({ version: version!, build: Number(number) }))
			.filter((release) => release.build >= build)
			.sort((a, b) => a.build - b.build)[0];
		if (!release) throw new Error(`No Visual Studio release found for build ${build}`);

		return { version: release.version, data: { installers } };
	},
	urls: ({ data: { installers } }) => installers,
});
