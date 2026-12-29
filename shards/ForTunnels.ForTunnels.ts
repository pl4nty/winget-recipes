// fortunnels.ru publishes no version number: winget builds sit at versioned paths. Start from the newest
// version in winget-pkgs and probe the next patch, minor and major numbers for the newest build.
const installerUrl = (version: string, arch: string) =>
	`https://fortunnels.ru/landing-assets/downloads/winget/${version}/fortunnels-windows+${arch}.zip`;

const exists = async (version: string) => {
	const { ok, status } = await Anthelion.ky.head(installerUrl(version, 'amd64'), {
		throwHttpErrors: false,
	});
	if (!ok && status !== 404)
		throw new Error(`Unexpected status ${status} for ForTunnels ${version}`);
	return ok;
};

const latestKnownVersion = async () => {
	const { data } = await Anthelion.github.rest.repos.getContent({
		owner: 'microsoft',
		repo: 'winget-pkgs',
		path: 'manifests/f/ForTunnels/ForTunnels',
	});
	if (!Array.isArray(data)) throw new Error('Unexpected winget-pkgs contents');
	const version = data
		.filter((entry) => entry.type === 'dir' && /^\d+\.\d+\.\d+$/.test(entry.name))
		.map((entry) => entry.name)
		.sort(Anthelion.compareVersions)
		.at(-1);
	if (!version) throw new Error('No ForTunnels version found in winget-pkgs');
	return version;
};

const newer = async (version: string) => {
	const [major, minor, patch] = version.split('.').map(Number) as [number, number, number];
	const candidates = [
		`${major + 1}.0.0`,
		`${major}.${minor + 1}.0`,
		...[3, 2, 1].map((step) => `${major}.${minor}.${patch + step}`),
	];
	for (const candidate of candidates) if (await exists(candidate)) return candidate;
};

export default defineShard({
	strategy: async () => {
		let version = await latestKnownVersion();
		for (let next = await newer(version); next; next = await newer(version)) version = next;

		return { version };
	},
	urls: ({ version }) =>
		(['x64', 'arm64'] as const).map((architecture) => ({
			url: installerUrl(version, architecture === 'x64' ? 'amd64' : architecture),
			overrides: { Architecture: architecture },
			nestedInstallerMatches: ['fortunnels.exe'],
		})),
	releaseNotes: { releaseNotesUrl: 'https://fortunnels.ru/' },
});
