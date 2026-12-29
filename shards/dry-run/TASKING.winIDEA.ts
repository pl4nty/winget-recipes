const base = 'https://www.tasking.com/documentation/release-notes/winidea/';

export default defineShard({
	strategy: async () => {
		const index = await Anthelion.ky(base).text();
		const {
			groups: [page],
		} = Anthelion.match(index, /<a[^>]+href="(\d+[-_]\d+[-_]\d+[\w-]*\.html)"/);
		const notesUrl = new URL(page!, base).href;
		const notes = await Anthelion.ky(notesUrl).text();
		const {
			groups: [version, build],
		} = Anthelion.match(notes, /winIDEA build number:\s*(?:<[^>]+>\s*)*(\d+(?:\.\d+){3})\.(\d+)/);
		const file = `winIDEA_x64_${version!.replaceAll('.', '_')}_${build!}`;

		return { version: version!, data: { file, notesUrl } };
	},
	urls: ({ data: { file } }) => [
		`https://www.isystem.com/downloads/winIDEA/setup/${file}.exe`,
		`https://www.isystem.com/downloads/winIDEA/setup/${file}.zip`,
	],
});
