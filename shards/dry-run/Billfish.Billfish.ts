// packageSystemSupport 1 is the 32-bit installer and 2 the 64-bit one
const latest = async (system: number) => {
	const response = await fetch(
		`https://front-gw.aunapi.com/applicationService/installer/getAppVersion?appId=10301011&versionCode=0.0.0.0&packageSystemSupport=${system}`,
	);
	if (!response.ok) throw new Error(`Billfish version check returned ${response.status}`);
	const { data } = (await response.json()) as {
		data?: { versionCode: string; downloadUrl: string };
	};
	if (!data?.versionCode || !data.downloadUrl)
		throw new Error(`No Billfish installer for system ${system}`);
	return data;
};

export default defineShard({
	strategy: async () => {
		const [x86, x64] = await Promise.all([latest(1), latest(2)]);
		if (x86.versionCode !== x64.versionCode)
			throw new Error(`Inconsistent versions: x86 ${x86.versionCode}, x64 ${x64.versionCode}`);

		return { version: x64.versionCode, data: { x86, x64 } };
	},
	urls: ({ data: { x86, x64 } }) => [
		{ url: x86.downloadUrl, overrides: { Architecture: 'x86' as const } },
		{ url: x64.downloadUrl, overrides: { Architecture: 'x64' as const } },
	],
	releaseNotes: { releaseNotesUrl: 'https://www.billfish.cn/help/gengxinrizhi' },
});
