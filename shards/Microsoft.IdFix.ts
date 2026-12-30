export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.github.rest.repos.getContent({
			owner: 'microsoft',
			repo: 'idfix',
			path: 'MSIs',
		});
		if (!Array.isArray(data)) throw new Error('MSIs is not a folder');
		const versions = data
			.map(({ name }) => /^IdFix\.Setup\.(\d+(?:\.\d+)+)\.msi$/i.exec(name)?.[1])
			.filter((version) => version !== undefined);
		const [version] = versions.sort((a, b) => Anthelion.compareVersions(b, a));
		if (!version) throw new Error('No installer in MSIs');

		return { version };
	},
	urls: ['https://github.com/microsoft/idfix/raw/refs/heads/master/MSIs/IdFix.Setup.{version}.msi'],
});
