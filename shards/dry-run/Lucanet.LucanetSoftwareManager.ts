export default defineShard({
	strategy: async () => {
		const site = 'https://youniverse.lucanet.com';
		const assemblies = await Anthelion.ky(`${site}/rest/update/v1/assemblies/`).json<
			Array<{ url: string }>
		>();
		const descriptors = (
			await Promise.all(
				assemblies.map(({ url }) =>
					Anthelion.ky(`${site}${url}`).json<Array<{ minLnSwMgrReleaseId?: string }>>(),
				),
			)
		).flat();
		const releases = [
			...new Set(descriptors.map((descriptor) => descriptor.minLnSwMgrReleaseId ?? '')),
		]
			.filter((id) => /^\d{4}\+\d+$/.test(id))
			.sort((a, b) => b.localeCompare(a, 'en', { numeric: true }));
		for (const id of releases) {
			const link = `https://cdn.lucanet.com/installer/LucaNet.SoftwareManager_Installer_${id}.msi`;
			if ((await fetch(link, { method: 'HEAD' })).ok)
				return { version: link, data: { links: [link] } };
		}
		throw new Error('No installer found');
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
