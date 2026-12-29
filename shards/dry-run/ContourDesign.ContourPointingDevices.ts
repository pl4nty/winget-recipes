export default defineShard({
	strategy: async () => {
		const {
			softwareVersions: [latest],
		} = await Anthelion.ky
			.post('https://services.contourdesign.com:9443/api/software-version', {
				json: { platformFilter: ['Win'] },
			})
			.json<{ softwareVersions: Array<{ version: string; fileName: string }> }>();
		if (!latest) throw new Error('No version found');

		return { version: latest.version, data: { links: [latest.fileName] } };
	},
	urls: ({ data: { links } }) => links,
});
