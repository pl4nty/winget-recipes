export default defineShard({
	version: { source: 'display' },
	strategy: async () => {
		const releases = await Promise.all(
			[32, 64].map((bits) =>
				Anthelion.ky(
					`https://utyautoupdate.synology.com/getUpdate/SynologyDriveClient?os=windows&bits=${bits}&include_beta=false`,
				).json<{ installer: { url: string } }>(),
			),
		);
		const links = releases.map(({ installer }) =>
			new URL(installer.url, 'https://global.synologydownload.com').href.replace(/\.exe$/, '.msi'),
		);
		const {
			groups: [base, hotfix, build],
		} = Anthelion.match(links[0], /(\d+\.\d+)\.(\d+)-(\d+)/);

		return { version: `${base}.${hotfix}.${build}`, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
