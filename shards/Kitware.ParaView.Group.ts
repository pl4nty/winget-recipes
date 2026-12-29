const files = 'https://www.paraview.org/files/';

export default {
	// paraview.org/files/ has one directory per minor (v6.2/). The newest one holds the non-MPI Windows
	// MSI, whose Python and MSVC parts (Python3.12-msvc2017) are read from the listing. The direct
	// /files/ path sends Last-Modified (the ReleaseDate); the website's download.php link does not.
	'Kitware.ParaView': defineShard({
		strategy: async () => {
			const index = await Anthelion.ky(files, { timeout: 60_000 }).text();
			const minor = [...index.matchAll(/href="v(\d+\.\d+)\/"/g)]
				.map(([, minor]) => minor!)
				.sort(Anthelion.compareVersions)
				.at(-1);
			if (!minor) {
				throw new Error('No ParaView release directory found');
			}

			const listing = await Anthelion.ky(`${files}v${minor}/`, { timeout: 60_000 }).text();
			const latest = [
				...listing.matchAll(
					/href="(ParaView-(\d+(?:\.\d+)+)-Windows-Python[\d.]+-msvc\d+-AMD64\.msi)"/g,
				),
			]
				.map(([, file, version]) => ({ file: file!, version: version! }))
				.sort((a, b) => Anthelion.compareVersions(a.version, b.version))
				.at(-1);
			if (!latest) {
				throw new Error(`No ParaView Windows MSI in v${minor}/`);
			}
			const { file, version } = latest;

			return { version, data: { minor, file } };
		},
		urls: ({ data: { minor, file } }) => [`${files}v${minor}/${file}`],
		releaseNotes: ({ version }) => ({
			releaseNotesUrl: `https://www.kitware.com/paraview-${version.replaceAll('.', '-')}-release-notes/`,
		}),
	}),
	// The files listing names every released MSI under its vN.N directory. Take the newest stable
	// MPI build. The direct /files/ path sends Last-Modified (the ReleaseDate); download.php does not.
	'Kitware.ParaView.MPI': defineShard({
		strategy: async () => {
			const listing = await fetch('https://www.paraview.org/files/listing.txt').then((response) =>
				response.text(),
			);
			const builds = [
				...listing.matchAll(
					/^\.\/(v\d+\.\d+)\/(ParaView-(\d+\.\d+\.\d+)-MPI-Windows-Python[\d.]+-msvc\d+-AMD64\.msi)\s/gm,
				),
			].map(([, directory, file, version]) => ({
				directory: directory!,
				file: file!,
				version: version!,
			}));
			const latest = builds.sort((a, b) => Anthelion.compareVersions(a.version, b.version)).at(-1);
			if (!latest) {
				throw new Error('No ParaView MPI Windows MSI found');
			}

			const { directory, file, version } = latest;
			return { version, data: { directory, file } };
		},
		urls: ({ data: { directory, file } }) => [
			`https://www.paraview.org/files/${directory}/${file}`,
		],
		releaseNotes: ({ version }) => ({
			releaseNotesUrl: `https://www.kitware.com/paraview-${version.replaceAll('.', '-')}-release-notes/`,
		}),
	}),
};
