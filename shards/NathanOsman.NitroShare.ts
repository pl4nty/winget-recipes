// Launchpad redirects each release file to its permanent launchpadlibrarian.net URL, which winget-pkgs uses.
const resolve = async (url: string) => {
	const location = (
		await Anthelion.ky.head(url, { redirect: 'manual', throwHttpErrors: false })
	).headers.get('location');
	if (!location) throw new Error(`No redirect location found for ${url}`);
	return location;
};

export default defineShard({
	strategy: async () => {
		const {
			captures: { series, version },
		} = Anthelion.match(
			await Anthelion.ky('https://launchpad.net/nitroshare/+download').text(),
			/launchpad\.net\/nitroshare\/(?<series>[^/]+)\/(?<version>\d+(?:\.\d+)+)\/\+download\/nitroshare-\k<version>-windows-x86_64\.exe"/,
			'No Windows installer found on the NitroShare download page',
		);
		const base = `https://launchpad.net/nitroshare/${series}/${version}`;

		return { version: version!, data: { base } };
	},
	urls: ({ version, data: { base } }) =>
		Promise.all(
			['x86_64', 'x86'].map((arch) =>
				resolve(`${base}/+download/nitroshare-${version}-windows-${arch}.exe`),
			),
		),
	releaseNotes: ({ data: { base } }) => ({ releaseNotesUrl: base }),
});
