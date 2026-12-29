export default defineShard({
	strategy: async () => {
		const releases = await Promise.all(
			[32].map((bits) =>
				Anthelion.ky(
					`https://utyautoupdate.synology.com/getUpdate/CloudStationBackup?os=windows&bits=${bits}&include_beta=false`,
				).json<{ installer: { url: string } }>(),
			),
		);
		const links = releases.map(
			({ installer }) => new URL(installer.url, 'https://global.synologydownload.com').href,
		);
		const {
			groups: [base, hotfix, build],
		} = Anthelion.match(links[0], /(\d+\.\d+)\.(\d+)-(\d+)/);

		return {
			version: `${base}.${hotfix}.${build}`,
			data: { links: [...links, links[0]!.replace(/\.exe$/, '.msi')] },
		};
	},
	urls: ({ data: { links } }) => links,
});
