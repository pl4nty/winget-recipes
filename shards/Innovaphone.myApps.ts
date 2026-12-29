// The App Store lists builds as concatenated JSON objects; build 1611053 of release 16r1 is 16.1.1053.
export default defineShard({
	strategy: async () => {
		const listing = await Anthelion.ky(
			'https://store.innovaphone.com/release/download/allsoftware',
			{ timeout: 60_000, retry: 3 },
		).text();
		const builds = [...listing.matchAll(/\{[^{}]*"id":"myappswindows"[^{}]*\}/g)].flatMap(
			([object]) => {
				const { idv, build } = JSON.parse(object) as { idv: string; build: string };
				const release = /^(\d+)r(\d+)$/.exec(idv);
				if (!release || !build.startsWith(release[1]! + release[2]!)) return [];
				return [
					{
						build,
						version: `${release[1]}.${release[2]}.${build.slice(release[1]!.length + release[2]!.length)}`,
					},
				];
			},
		);
		const latest = builds.sort((a, b) => Anthelion.compareVersions(a.version, b.version)).at(-1);
		if (!latest) throw new Error('No myappswindows build found in the App Store listing');
		const url = (file: string) =>
			`https://store.innovaphone.com/release/innovaphone-appstore?filename=${latest.build}myappswindows${file}&nameout=${file}&update=true`;

		return { version: latest.version, data: { url } };
	},
	urls: ({ data: { url } }) => [
		{ url: url('myAppsSetup32.msi'), overrides: { Architecture: 'x86' } },
		{ url: url('myAppsSetup.msi'), overrides: { Architecture: 'x64' } },
	],
});
