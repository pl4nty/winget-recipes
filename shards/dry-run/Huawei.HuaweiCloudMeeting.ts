export default defineShard({
	strategy: async () => {
		const releases = await Promise.all(
			['intl.', ''].map((region) =>
				Anthelion.ky(
					`https://${region}meeting.huaweicloud.com/v1/usg/tms/softterm/version/query?userType=cloudlink-windows&currentVersion=9.7.7`,
				).json<{ upgradeVersion: string; versionPath: string }>(),
			),
		);

		return {
			version: releases[0]!.upgradeVersion,
			data: { links: releases.map(({ versionPath }) => versionPath) },
		};
	},
	urls: ({ data: { links } }) => links,
});
