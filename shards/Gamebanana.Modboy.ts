// GameBanana's tool API lists the installers newest first; only the file description carries the version.
type File = { _sFile: string; _sDownloadUrl: string; _sDescription: string };
type Update = { _sName: string; _sProfileUrl: string };

export default defineShard({
	strategy: async () => {
		const { _aFiles: files }: { _aFiles: File[] } = await fetch(
			'https://gamebanana.com/apiv11/Tool/6321/ProfilePage',
		).then((response) => response.json());
		const file = files.find((f) => /^modboy_install.*\.exe$/i.test(f._sFile));
		if (!file) throw new Error('No Modboy installer on GameBanana tool 6321');
		const {
			captures: { version },
		} = Anthelion.match(
			file._sDescription,
			/\bv(?<version>\d+(?:\.\d+)+)/,
			`No version in "${file._sDescription}"`,
		);
		// Each release has an update post named "v3.11 - ...", which is its release notes page.
		const { _aRecords: updates }: { _aRecords: Update[] } = await fetch(
			'https://gamebanana.com/apiv11/Tool/6321/Updates?_nPage=1&_nPerpage=10',
		).then((response) => response.json());
		const post = updates.find(({ _sName }) => _sName.toLowerCase().split(' ')[0] === `v${version}`);

		return { version: version!, data: { file, post } };
	},
	urls: ({ data: { file } }) => [{ url: file._sDownloadUrl, overrides: { Architecture: 'x64' } }],
	releaseNotes: ({ data: { post } }) => (post ? { releaseNotesUrl: post._sProfileUrl } : {}),
});
