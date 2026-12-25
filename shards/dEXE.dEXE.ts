export default defineShard({
	strategy: async () => {
		const commit = await Anthelion.getLatestFileCommit({
			owner: 'turtle170',
			repo: 'dEXE',
			path: 'dexe.zip',
		});
		const cargo = await fetch(
			`https://raw.githubusercontent.com/turtle170/dEXE/${commit}/Cargo.toml`,
		).then((response) => response.text());
		const [version] = Anthelion.match(cargo, /^version = "(.+)"$/gm).groups;

		return { version, data: { commit } };
	},
	state: ({ data: { commit } }) => commit,
	urls: ({ data: { commit } }) => [`https://github.com/turtle170/dEXE/raw/${commit}/dexe.zip`],
});
