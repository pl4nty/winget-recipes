export default defineShard({
	strategy: async () => {
		const apps = await Anthelion.ky('https://pkg-cdn.jianguoyun.com/static/exe/latestVersion').json<
			Array<{ OS: string; exVer: string; exUrl: string }>
		>();
		const files = ['x86', 'x64', 'arm64']
			.map((arch) => apps.find(({ OS }) => OS === `yiyang-suite-win-${arch}`))
			.filter((app) => app !== undefined);

		return { version: files[0]!.exVer, data: { links: files.map(({ exUrl }) => exUrl) } };
	},
	urls: ({ data: { links } }) => links,
});
