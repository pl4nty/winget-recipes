// The SDK page links each build through go.microsoft.com, so the installer URL is the redirect's destination.
export default defineShard({
	strategy: async () => {
		const page = await fetch(
			'https://learn.microsoft.com/en-us/windows/apps/windows-sdk/downloads',
		).then((response) => response.text());
		const {
			captures: { version, link },
		} = Anthelion.match(
			page,
			/Windows SDK for Windows 11 \((?<version>10\.0\.28000\.\d+)\)<\/strong>[\s\S]*?linkid=(?<link>\d+)/i,
			'No Windows SDK 28000 build found',
		);
		const response = await fetch(`https://go.microsoft.com/fwlink/?linkid=${link}`, {
			method: 'HEAD',
			redirect: 'manual',
		});
		const url = response.headers.get('location');
		if (!url) throw new Error(`No installer redirect for Windows SDK ${version}`);

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
	releaseNotes: ({ version }) => ({
		releaseNotesUrl: `https://learn.microsoft.com/en-us/windows/apps/windows-sdk/release-notes#build-${version.replaceAll('.', '')}`,
	}),
});
