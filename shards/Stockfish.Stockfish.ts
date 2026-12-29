// Tags are sf_19, sf_17.1, ...; upstream versions are 19.0, 17.1, ...
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'official-stockfish',
			repo: 'Stockfish',
			tagRegex: /^sf_/,
		});
		const version = release.version.includes('.') ? release.version : `${release.version}.0`;

		return { version, data: { release } };
	},
	urls: ({ data: { release } }) => [
		`https://github.com/official-stockfish/Stockfish/releases/download/${release.rawTag}/stockfish-windows-x86-64-universal.zip`,
		`https://github.com/official-stockfish/Stockfish/releases/download/${release.rawTag}/stockfish-windows-arm64-universal.zip`,
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'official-stockfish',
		repo: 'Stockfish',
		tag: release.rawTag,
	}),
});
