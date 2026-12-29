type Releases = Record<
	string,
	{
		updates: Record<
			string,
			Record<
				string,
				{ ea: string; assets: Record<string, Record<string, Record<string, { url: string }>>> }
			>
		>;
	}
>;

// SapMachine's release index lists every update of a major version; GitHub's release list is
// dominated by newer early-access builds, so read the 24 updates from the index instead.
function sapMachine24(kind: 'jdk' | 'jre') {
	return defineShard({
		strategy: async () => {
			const releases = await Anthelion.ky(
				'https://sap.github.io/SapMachine/assets/data/sapmachine-releases-all.json',
				{
					timeout: 60_000,
					retry: 3,
				},
			).json<Releases>();
			const installers = Object.values(releases['24']?.updates ?? {})
				.flatMap((tags) => Object.values(tags))
				.filter((tag) => tag.ea === 'false')
				.map((tag) => tag.assets[kind]?.['windows-x64']?.msi?.url)
				.filter((url): url is string => url !== undefined)
				.map((url) => ({
					url,
					version: /sapmachine-j(?:dk|re)-(\d+(?:\.\d+)*)_windows-x64_bin\.msi$/.exec(url)?.[1],
				}))
				.filter(
					(installer): installer is { url: string; version: string } =>
						installer.version !== undefined,
				);
			const latest = installers
				.sort((a, b) => Anthelion.compareVersions(a.version, b.version))
				.at(-1);
			if (!latest) throw new Error(`No SapMachine 24 ${kind.toUpperCase()} MSI found`);

			return { version: latest.version, data: { latest } };
		},
		urls: ({ data: { latest } }) => [latest.url],
		releaseNotes: ({ data: { latest } }) => ({
			releaseNotesUrl: `https://github.com/SAP/SapMachine/releases/tag/sapmachine-${latest.version}`,
		}),
	});
}

export default {
	'SAP.SapMachine.24.JDK': sapMachine24('jdk'),
	'SAP.SapMachine.24.JRE': sapMachine24('jre'),
};
