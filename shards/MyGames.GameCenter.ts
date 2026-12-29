const url = 'https://static.gc.my.games/MyGamesLoader.exe';

// The loader's product version is 4.0.<build>.<revision>, which the package writes as 4.<build>.<revision>.
export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(url);
		const {
			groups: [major, rest],
		} = Anthelion.match(
			versions.product,
			/^(\d+)\.0\.(\d+\.\d+)$/,
			'No product version in the loader',
		);

		return { version: `${major}.${rest}` };
	},
	urls: [url],
});
