export default defineShard({
	strategy: async () => {
		const releases = await Promise.all(
			[{}, { arch: 'x86_64' }].map(async (arch) => {
				const q = JSON.stringify([
					{ 'package-type': 'rooms', channel: '1410000391', platform: 'windows', ...arch },
				]);
				const response = await Anthelion.ky(
					'https://meeting.tencent.com/web-service/query-download-info',
					{ searchParams: { q, nonce: 'AAAAAAAAAAAAAAAA' } },
				).json<{ 'info-list': Array<{ version: string; url: string }> }>();
				return response['info-list'][0]!;
			}),
		);
		if (releases[0]!.version !== releases[1]!.version)
			throw new Error('The x86 and x64 versions differ');

		return {
			version: releases[1]!.version,
			data: { links: releases.map(({ url }) => url.replace('.officialwebsite', '')) },
		};
	},
	urls: ({ data: { links } }) => links,
});
