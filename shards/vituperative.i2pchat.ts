export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.github.rest.repos.getContent({
			owner: 'vituperative',
			repo: 'i2pchat',
			path: 'docs',
		});
		if (!Array.isArray(data)) throw new Error('docs is not a folder');
		const versions = data
			.map(({ name }) => /^I2PChat(\d+(?:\.\d+)+)-Win32\.zip$/i.exec(name)?.[1])
			.filter((version) => version !== undefined);
		const [version] = versions.sort((a, b) => Anthelion.compareVersions(b, a));
		if (!version) throw new Error('No installer in docs');

		return { version };
	},
	urls: [
		'https://github.com/vituperative/i2pchat/raw/refs/heads/master/docs/I2PChat{version}-Win32.zip',
	],
});
