const url = 'https://www.plenom.com/download/70652/';

// The download only reports its versioned filename in Content-Disposition on GET (HEAD returns nothing)
export default defineShard({
	strategy: async () => {
		const controller = new AbortController();
		const response = await fetch(url, { signal: controller.signal });
		const disposition = response.headers.get('content-disposition') ?? '';
		const type = response.headers.get('content-type');
		controller.abort();
		const {
			groups: [version],
		} = Anthelion.match(
			disposition,
			/Busylight-for-MS-Teams-Win-(\d+(?:\.\d+)+)\.zip/,
			`No versioned filename in Content-Disposition (status ${response.status}, content-type ${type}, disposition "${disposition}")`,
		);

		return { version };
	},
	urls: [
		{
			url,
			overrides: { Architecture: 'x64' },
			nestedInstallerMatches: ['Busylight4MS_Teams_ClientSide_Setup_64bit.msi'],
		},
		{
			url,
			overrides: { Architecture: 'x86' },
			nestedInstallerMatches: ['Busylight4MS_Teams_ClientSide_Setup_32bit.msi'],
		},
	],
});
