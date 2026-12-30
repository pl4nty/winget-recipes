// The repository has no releases: each version is a zip in the bin folder, named after its first two numbers.
export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.github.rest.repos.getContent({
			owner: 'jrathlev',
			repo: 'InnoUnpacker-Windows-GUI',
			path: 'innounp-2/bin',
		});
		const file = (Array.isArray(data) ? data : [])
			.filter(({ name }) => /^innounp-\d+\.zip$/i.test(name))
			.sort((a, b) => a.name.localeCompare(b.name))
			.at(-1);
		if (!file?.download_url) throw new Error('No innounp zip in the bin folder');

		return { version: { source: 'product' }, data: { url: file.download_url } };
	},
	urls: ({ data: { url } }) => [{ url, nestedInstallerMatches: ['innounp.exe'] }],
});
