export default defineShard({
	strategy: async () => {
		// LicenseServer ships with each Altova release. The archive list on a product download page names
		// each release, newest first (2025r2, 2025, ...); its download page links the LicenseServer setup.
		const page = await fetch('https://www.altova.com/mapforce-server/download').then((response) =>
			response.text(),
		);
		const release = /<option value="(2025(?:r\d+)?(?:sp\d+)?)">/i.exec(page)?.[1];
		if (!release) throw new Error('No 2025 release in the download archive');
		const download = await fetch(
			`https://www.altova.com/thankyou?ProductCode=LS&EditionCode=Z&InstallerType=Product&Lang=multi&OperatingSystem=win32&FromArchive=true&Release=${release}`,
		).then((response) => response.text());
		const match =
			/href="(https:\/\/cdn\.sw\.altova\.com\/v[^/"]+\/multi-lingual\/LicenseServer(\d+(?:\.\d+)+))\.exe"/i.exec(
				download,
			);
		if (!match) throw new Error(`No LicenseServer setup for release ${release}`);
		const [, url, version] = match as unknown as [string, string, string];

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [`${url}.exe`, `${url}_x64.exe`],
	releaseNotes: { releaseNotesUrl: 'https://www.altova.com/support/release-notes' },
});
