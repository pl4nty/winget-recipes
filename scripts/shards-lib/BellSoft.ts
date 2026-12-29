type Release = { version: string; filename: string; featureVersion: number; interimVersion: number; updateVersion: number; patchVersion: number; extraVersion: number; buildVersion: number };

const architectures = { i586: 'x86', amd64: 'x64', aarch64: 'arm64' } as const;
const parts = (release: Release) => [release.featureVersion, release.interimVersion, release.updateVersion, release.patchVersion, release.extraVersion, release.buildVersion];
const newer = (a: Release, b: Release) => {
	const [x, y] = [parts(a), parts(b)];
	const index = x.findIndex((part, i) => part !== y[i]);
	return index !== -1 && x[index] > y[index];
};

// 26.0.2+13 -> 26.0.2.13 and 26.0.2.1+1 -> 26.0.2.101 (patch * 100 + build).
const toFourPart = (version: string) => {
	const {
		captures: { base, patch, build },
	} = Anthelion.match(version, /^(?<base>\d+\.\d+\.\d+)(?:\.(?<patch>\d+))?\+(?<build>\d+)$/);
	return `${base}.${patch ? Number(patch) * 100 + Number(build) : build}`;
};

// "latest" lists one release per update type (PSU 21.0.13.0.3+5, CSPU 21.0.13.1+5) in no fixed order, so take the highest.
export const liberica = (feature: number, bundle: string, { display = false, fourPart = false, releaseNotes = false } = {}) =>
	defineShard({
		strategy: async () => {
			const releases: Release[] = await fetch(
				`https://api.bell-sw.com/v1/liberica/releases?version-feature=${feature}&version-modifier=latest&os=windows&package-type=msi&bundle-type=${bundle}`,
			).then((response) => response.json());
			const latest = releases.reduce((a, b) => (newer(b, a) ? b : a));
			const installers = Object.entries(architectures).flatMap(([name, Architecture]) =>
				releases
					.filter((release) => release.version === latest.version && release.filename.includes(`-windows-${name}`))
					.map((release) => ({ url: `https://download.bell-sw.com/java/${release.version}/${release.filename}`, overrides: { Architecture } })),
			);

			const version = fourPart ? toFourPart(latest.version) : latest.version;
			return { version: display ? { source: 'display' as const } : version, data: { installers, latest } };
		},
		urls: ({ data }) => data.installers,
		...(releaseNotes && {
			releaseNotes: ({ data }) => ({
				releaseNotesUrl: `https://docs.bell-sw.com/liberica-jdk/${data.latest.version.replace('+', 'b')}/general/release-notes/`,
			}),
		}),
	});

// The NIK API reports versions with a build suffix (23.1.13+1) that upstream PackageVersion drops.
export const nik = (java: number, bundle: 'standard' | 'core' | 'full') =>
	defineShard({
		strategy: async () => {
			const [release]: { version: string; downloadUrl: string }[] = await fetch(
				`https://api.bell-sw.com/v1/nik/releases?component-version=liberica@${java}&version-modifier=latest&os=windows&arch=x86&bitness=64&package-type=msi&bundle-type=${bundle}`,
			).then((response) => response.json());
			if (!release) throw new Error('No Liberica NIK release found');
			const {
				captures: { version },
			} = Anthelion.match(release.version, /^(?<version>\d+(?:\.\d+)+)\+\d+$/);
			const {
				captures: { tag },
			} = Anthelion.match(release.downloadUrl, /\/releases\/download\/(?<tag>[^/]+)\//);

			return { version, data: { release, tag } };
		},
		urls: ({ data: { release } }) => [release.downloadUrl],
		releaseNotes: ({ data: { tag } }) => ({
			releaseNotesUrl: `https://docs.bell-sw.com/liberica-nik/${tag.replaceAll('+', 'b')}/general/release-notes/`,
		}),
	});
