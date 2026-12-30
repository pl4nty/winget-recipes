export default defineShard({
	strategy: async () => {
		const { 'latest-runtime': release } = await Anthelion.ky(
			'https://builds.dotnet.microsoft.com/dotnet/release-metadata/2.2/releases.json',
		).json<{ 'latest-runtime': string }>();
		// The MSI files hold another version, so read it from the bundle.
		const { versions } = await Anthelion.komac.analyzeInstaller(
			`https://builds.dotnet.microsoft.com/dotnet/Runtime/${release}/dotnet-runtime-${release}-win-x64.exe`,
		);

		return { version: versions.product!, data: { release } };
	},
	urls: ['x64.msi', 'x86.msi', 'arm.zip'].map(
		(file) =>
			`https://builds.dotnet.microsoft.com/dotnet/Runtime/{data.release}/dotnet-runtime-{data.release}-win-${file}`,
	),
});
