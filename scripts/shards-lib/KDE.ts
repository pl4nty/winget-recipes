const read = (url: string) => Anthelion.ky(url).text();

export const newestFolder = async (url: string, regex: RegExp) => {
	const folder = [...(await read(url)).matchAll(/href="([^"/]+)\/"/g)]
		.map(([, name]) => name!)
		.filter((name) => regex.test(name))
		.sort(Anthelion.compareVersions)
		.at(-1);
	if (!folder) throw new Error(`No folder for ${regex} in ${url}`);
	return folder;
};

// The file name has only the CI build number. The package version is {major}.{minor * 100 + patch}.{build}.0,
// with the first three numbers from the CMakeLists.txt of the branch.
export const sideloadAppx = async (project: string, branch: string, versionRegex: RegExp) => {
	const folder = `https://cdn.kde.org/ci-builds/${project}/${branch.replace('/', '-')}/windows/`;
	const {
		groups: [file, build],
	} = Anthelion.match(
		await read(folder),
		/href="([^"]+-(\d+)-windows-cl-msvc\d+-x86_64-sideload\.appx)"/,
		`No sideload package in ${folder}`,
	);
	const cmake = `https://invent.kde.org/${project}/-/raw/${branch}/CMakeLists.txt`;
	const {
		groups: [major, minor, patch],
	} = Anthelion.match(await read(cmake), versionRegex, `No version in ${cmake}`);

	return {
		version: `${major}.${Number(minor) * 100 + Number(patch)}.${build}.0`,
		data: { url: `${folder}${file}` },
	};
};

// The branch of the next series exists before its release, so the series comes from the newest KDE Gear release.
export const gearAppx = (project: string) =>
	defineShard({
		strategy: async () => {
			const release = await newestFolder(
				'https://download.kde.org/stable/release-service/',
				/^\d+\.\d+\.\d+$/,
			);
			return sideloadAppx(
				project,
				`release/${release.split('.').slice(0, 2).join('.')}`,
				/VERSION_MAJOR "(\d+)"[^]*?VERSION_MINOR "(\d+)"[^]*?VERSION_MICRO "(\d+)"/,
			);
		},
		urls: ({ data: { url } }) => [url],
	});
