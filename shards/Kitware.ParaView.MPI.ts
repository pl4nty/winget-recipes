// The files listing names every released MSI under its vN.N directory. Take the newest stable
// MPI build. The direct /files/ path sends Last-Modified (the ReleaseDate); download.php does not.
export default defineShard({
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
	urls: ({ data: { directory, file } }) => [`https://www.paraview.org/files/${directory}/${file}`],
	releaseNotes: ({ version }) => ({
		releaseNotesUrl: `https://www.kitware.com/paraview-${version.replaceAll('.', '-')}-release-notes/`,
	}),
});
