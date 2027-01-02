export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.ky(
			'https://api.nuget.org/v3-flatcontainer/microsoft.windows.cswinrt/index.json',
		).json<{ versions: string[] }>();

		return { version: versions.filter((version) => !version.includes('-')).at(-1)! };
	},
	urls: [
		'https://api.nuget.org/v3-flatcontainer/microsoft.windows.cswinrt/{version}/microsoft.windows.cswinrt.{version}.nupkg',
	],
});
