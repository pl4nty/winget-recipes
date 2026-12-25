// The download URL never changes; the product page states the current version
// and links its release notes. winget uses four-part versions (1.65 -> 1.65.0.0).
export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky('https://winaero.com/winaero-tweaker/').text();
		const {
			groups: [shortVersion],
		} = Anthelion.match(page, /The latest version is (?:<[^>]+>)*(\d+(?:\.\d+)+)/);
		const parts = shortVersion!.split('.');
		while (parts.length < 4) parts.push('0');
		const version = parts.join('.');

		const notes = new RegExp(
			`<p>${shortVersion!.replaceAll('.', '\\.')}</p><p>(?:[^<]|<(?!/p>))*?href="([^"]+)"`,
		).exec(page)?.[1];

		return { version, data: { notes, shortVersion } };
	},
	urls: [
		{
			url: 'https://winaerotweaker.com/download/winaerotweaker.zip',
			overrides: { Architecture: 'x86' },
		},
		{
			url: 'https://winaerotweaker.com/download/winaerotweaker.zip',
			overrides: { Architecture: 'x64' },
		},
	],
	releaseNotes: ({ data: { notes, shortVersion } }) => ({
		releaseNotesUrl: notes
			? new URL(notes, 'https://winaero.com/').href
			: `https://winaero.com/winaero-tweaker-${shortVersion!.replaceAll('.', '-')}-released/`,
	}),
});
