export default defineShard({
	version: { source: 'product' },
	strategy: async () => {
		const releases = await Anthelion.ky('https://download.codebuddy.ai/aiide/version.json').json<
			Record<string, { stable: { version: string } }>
		>();

		return { version: releases['win32-x64-user']!.stable.version };
	},
	urls: [
		'https://download.codebuddy.ai/aiide/win32-x64-user/WorkBuddyCode-win32-x64-user-{version}.exe',
	],
});
