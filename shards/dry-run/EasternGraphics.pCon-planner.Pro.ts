export default defineShard({
	strategy: async () => {
		const feed = await Anthelion.ky(
			'https://downloads.pcon-solutions.com/pCon/planner/updateinfo.ini',
		).text();
		const section = feed.split(/^\[/m).find((part) => part.startsWith('pCon.planner Pro64]'));
		const version = [...(section ?? '').matchAll(/^([\d.]+)\s*=\s*Current/gim)].at(-1)?.[1];
		if (!version) throw new Error('No current version');

		return {
			version,
			data: {
				links: [
					`https://downloads.pcon-solutions.com/pCon/planner/${version.split('.').slice(0, 2).join('.')}/pCon.planner_Pro_Installer.exe`,
				],
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
