export default defineShard({
	strategy: async () => {
		// The API refuses the default Accept header.
		const { releases } = await Anthelion.ky('https://nxvms.com/api/utils/downloads-releases', {
			headers: { accept: '*/*' },
		}).json<{ releases: { version: string; buildNumber: string } }>();

		return { version: releases.version, data: releases };
	},
	urls: ({ version, data: { buildNumber } }) => [
		`https://updates.networkoptix.com/default/${buildNumber}/windows/nxwitness-server-${version}-windows_x64.exe`,
	],
});
