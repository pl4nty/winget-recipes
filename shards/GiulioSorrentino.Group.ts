// The release tags do not follow the package versions: newer MSIs are added to the same release, and only their
// file names carry the full version, so take the MSI with the greatest version.
const newestMsi = (repo: string, regex: RegExp) => async () => {
	const release = await Anthelion.getLatestRelease({
		owner: 'GiulianoSpaghetti',
		repo,
		useLatestEndpoint: true,
	});
	const latest = release.assets
		.flatMap(({ name, browser_download_url: url }) => {
			const version = regex.exec(name)?.[1];
			return version ? [{ url, version }] : [];
		})
		.sort((a, b) => Anthelion.compareVersions(a.version, b.version))
		.at(-1);
	if (!latest) throw new Error(`No MSI in ${repo} ${release.rawTag}`);

	return { version: latest.version, data: { url: latest.url, tag: release.rawTag } };
};

export default {
	'GiulioSorrentino.CBriscola.Avalonia': defineShard({
		strategy: newestMsi(
			'CBriscola.Material',
			/^CBriscola\.Avalonia-(\d+(?:\.\d+)+)-material-amd64\.msi$/i,
		),
		urls: ({ data: { url } }) => [url],
		releaseNotes: ({ data: { tag } }) => ({
			source: 'github',
			owner: 'GiulianoSpaghetti',
			repo: 'CBriscola.Material',
			tag,
			cleanup: false,
		}),
	}),
	'GiulioSorrentino.Latorredibabele': defineShard({
		strategy: newestMsi('Solitario.Avalonia', /^Solitario\.Avalonia-(\d+(?:\.\d+)+)-amd64\.msi$/i),
		urls: ({ data: { url } }) => [url],
	}),
	'GiulioSorrentino.ilfortunedinumeronezefiro': defineShard({
		strategy: newestMsi(
			'ZefiroFortune',
			/^ilfortunedinumeronezefiro-(\d+(?:\.\d+)+)-zafiro-amd64\.msi$/i,
		),
		urls: ({ data: { url } }) => [url],
	}),
	'GiulioSorrentino.numeronesfortuneinavalonia': defineShard({
		strategy: newestMsi(
			'numfortune.material',
			/^numfortune\.Avalonia-(\d+(?:\.\d+)+)-material-amd64\.msi$/i,
		),
		urls: ({ data: { url } }) => [url],
	}),
};
