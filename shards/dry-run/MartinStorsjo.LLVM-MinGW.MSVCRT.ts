export default defineShard({
	strategy: async () => {
		const { data: release } = await Anthelion.github.rest.repos.getLatestRelease({
			owner: 'mstorsjo',
			repo: 'llvm-mingw',
		});
		const {
			groups: [llvm],
		} = Anthelion.match(
			release.name ?? '',
			/LLVM (\d+(?:\.\d+)+)/,
			'No LLVM version in the release name',
		);

		return { version: `${llvm}-${release.tag_name}`, data: { tag: release.tag_name } };
	},
	urls: [
		'https://github.com/mstorsjo/llvm-mingw/releases/download/{data.tag}/llvm-mingw-{data.tag}-msvcrt-i686.zip',
		'https://github.com/mstorsjo/llvm-mingw/releases/download/{data.tag}/llvm-mingw-{data.tag}-msvcrt-x86_64.zip',
	],
});
