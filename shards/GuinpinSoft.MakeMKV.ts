// Upstream keeps the leading "v" in PackageVersion (v2.0.0), which Anthelion strips
// from detected versions, so the installer name is read from the download page as is.
export default defineShard({
	strategy: async () => {
		const page = await fetch('https://www.makemkv.com/download/').then((response) =>
			response.text(),
		);
		const {
			captures: { tag },
		} = Anthelion.match(
			page,
			/Setup_MakeMKV_(?<tag>v\d+(?:\.\d+)+)\.exe/,
			'No MakeMKV installer found',
		);

		return { version: tag, data: { tag } };
	},
	version: ({ data: { tag } }) => tag,
	urls: ({ data: { tag } }) => [`https://www.makemkv.com/download/Setup_MakeMKV_${tag}.exe`],
	releaseNotes: { releaseNotesUrl: 'https://www.makemkv.com/download/history.html' },
});
