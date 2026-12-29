export default defineShard({
	strategy: async () => {
		const releases = await Promise.all(
			[32, 64].map((bits) =>
				Anthelion.ky(
					`https://utyautoupdate.synology.com/getUpdate/ActiveBackupBusinessAgent?os=windows&bits=${bits}&include_beta=false`,
				).json<{ installer: { url: string } }>(),
			),
		);
		const links = releases.map(
			({ installer }) => new URL(installer.url, 'https://global.synologydownload.com').href,
		);
		const {
			groups: [base, , build],
		} = Anthelion.match(links[0], /(\d+\.\d+)\.(\d+)-(\d+)/);

		return { version: `${base}.${build}`, data: { links } };
	},
	urls: ({ data: { links } }) => links,
});
