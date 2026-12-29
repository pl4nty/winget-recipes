export default defineShard({
	strategy: async () => {
		const releases = await Promise.all(
			['win86', 'win64'].map((client) =>
				Anthelion.ky(`https://cloud-api.yandex.net/v1/disk/clients/${client}/installer`).json<{
					version: string;
					file: string;
				}>(),
			),
		);
		if (releases[0]!.version !== releases[1]!.version)
			throw new Error('The x86 and x64 versions differ');

		return { version: releases[1]!.version, data: { links: releases.map(({ file }) => file) } };
	},
	urls: ({ data: { links } }) => links,
});
