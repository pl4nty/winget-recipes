export default defineShard({
	strategy: async () => {
		const { version, rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'SamsidParty',
			repo: 'OberonRemote',
		});

		return { version: version.replace(/^(\d+\.\d+)\.0$/, '$1'), data: { rawTag } };
	},
	urls: ({ data: { rawTag } }) => [
		`https://github.com/SamsidParty/OberonRemote/releases/download/${rawTag}/Oberon.Remote.Windows.zip`,
	],
});
