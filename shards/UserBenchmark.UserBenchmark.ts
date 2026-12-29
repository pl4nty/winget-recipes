const installer = {
	url: 'https://www.userbenchmark.com/resources/download/UserBenchmark.zip',
	nestedInstallerMatches: ['UserBenchmark/UserBenchmark.exe'],
};

export default defineShard({
	strategy: async () => {
		const state = (await Anthelion.ky.head(installer.url)).headers.get('etag');
		if (!state) throw new Error('No ETag header found');

		const analysis = await Anthelion.komac.analyzeInstaller(installer);
		const file =
			analysis.versions.file ??
			analysis.installers.find(({ versions }) => versions.file)?.versions.file;
		if (!file) throw new Error('No FileVersion found');

		// The file version is 5.4.0.0, but winget-pkgs uses 5.4
		const version = file.replace(/^(\d+\.\d+(?:\.\d+)*?)(?:\.0)+$/, '$1');

		return { version, data: { state } };
	},
	urls: [installer],
	state: ({ data: { state } }) => state,
	replace: true,
});
