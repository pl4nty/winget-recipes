// The download page answers CI with a Cloudflare challenge, but the setup exe does not. Its FileVersion
// 2026.11.20.4 is build 20261120d, whose dated folders (x64 and arm64) are what upstream uses.
const packageIdentifier = 'TopalaSoftwareSolutions.SIW';
const site = 'https://www.gtopala.com/download';
const latest = `${site}/siwtrial-setup.exe`;

const run = async () => {
	const response = await fetch(latest, { method: 'HEAD' });
	const state = response.headers.get('etag');
	if (!response.ok || !state) throw new Error(`No ETag for ${latest} (${response.status})`);

	const notes = { releaseNotesUrl: 'https://www.gtopala.com/releases/index.php' };
	if (await Anthelion.isStateMatching({ packageIdentifier, state })) {
		return { version: { source: 'file' }, urls: () => [latest], state, releaseNotes: notes };
	}

	const version = (await Anthelion.komac.analyzeInstaller(latest)).versions.file?.trim();
	const [, year, month, day, build] =
		/^(\d{4})\.(\d{1,2})\.(\d{1,2})\.(\d{1,2})$/.exec(version ?? '') ?? [];
	if (!version || !build) throw new Error(`Unexpected SIW FileVersion ${version}`);
	const letter = build === '0' ? '' : String.fromCharCode(96 + Number(build));
	const folder = `${site}/${year}${month!.padStart(2, '0')}${day!.padStart(2, '0')}${letter}`;

	return {
		version,
		urls: () => [
			{ url: `${folder}/siwtrial-setup.exe`, overrides: { Architecture: 'x64' as const } },
			{ url: `${folder}-arm64/siwtrial-setup.exe`, overrides: { Architecture: 'arm64' as const } },
		],
		state,
		releaseNotes: notes,
	};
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
