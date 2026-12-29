export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.github.rest.git.listMatchingRefs({
			owner: 'AB-KeyNub',
			repo: 'KeyNub-SDK',
			ref: 'tags/licd-tool-v',
		});
		const versions = data
			.map(({ ref }) => ref.replace('refs/tags/licd-tool-v', ''))
			.filter((version) => /^\d+(?:\.\d+)+$/.test(version));
		const [version] = versions.sort((a, b) => Anthelion.compareVersions(b, a));
		if (!version) throw new Error('No licd-tool tag');

		return { version };
	},
	urls: [
		'https://github.com/AB-KeyNub/KeyNub-SDK/raw/licd-tool-v{version}/natives/win-x64/licd-tool.exe',
		'https://github.com/AB-KeyNub/KeyNub-SDK/raw/licd-tool-v{version}/natives/win-x86/licd-tool.exe',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://github.com/AB-KeyNub/KeyNub-SDK/blob/master/tools/licd-tool/README.md',
	},
});
