// The download button's link 302s to a dated CDN path (cidian/static/<major.minor>/<yymmdd>/YoudaoDictSetup.exe).
// The path names no full version, so the version comes from the installer and the path is the state.
const run = async () => {
	const res = await Anthelion.ky('https://cidian.youdao.com/download/YoudaoDict.exe', {
		redirect: 'manual',
		throwHttpErrors: false,
	});
	const location = res.headers.get('location');
	if (!location || !/\/cidian\/static\/[\d.]+\/\d+\/YoudaoDictSetup\.exe$/.test(location)) {
		throw new Error(`Unexpected Youdao download redirect: ${location}`);
	}
	const url = location.replace(/^http:/, 'https:');
	const installer = { url, overrides: { Architecture: 'x86' as const } };
	const notes = { releaseNotesUrl: 'https://fanyi.youdao.com/download-release-notes' };

	// Anthelion skips the update on a matching state before it resolves the version
	if (
		await Anthelion.isStateMatching({ packageIdentifier: 'Youdao.YoudaoTranslate', state: url })
	) {
		return {
			version: { source: 'file' },
			urls: () => [installer],
			state: url,
			releaseNotes: notes,
		};
	}

	// The setup exe has a FileVersion but no ProductVersion
	const { versions } = await Anthelion.komac.analyzeInstaller(installer);
	const version = versions.file ?? versions.product;
	if (!version) {
		throw new Error('No FileVersion or ProductVersion found in YoudaoDictSetup.exe');
	}

	// The release notes page renders this config's logList; use the entry for this version when it is listed
	const config =
		'https://api-overmind.youdao.com/openapi/get/luna/dict/luna-front/prod/cidianConfig';
	const { data } = await Anthelion.ky(config).json<{
		data: { value: { logList: { version: string }[] } };
	}>();
	const index = data.value.logList.findIndex(
		(entry) => entry.version.replace(/^v/, '') === version,
	);
	const releaseNotes =
		index === -1
			? notes
			: {
					source: 'json' as const,
					sourceUrl: config,
					path: `data.value.logList.${index}.desc.0`,
					nestedSource: 'plain-text' as const,
					cleanup: false,
					...notes,
				};

	return { version, urls: () => [installer], state: url, releaseNotes: releaseNotes };
};

export default defineShard({
	strategy: async () => {
		const result = await run();
		return { version: result.version, data: { result } };
	},
	urls: ({ data }) => data.result.urls(),
	state: ({ data }) => data.result.state,
	releaseNotes: ({ data }) => data.result.releaseNotes,
});
