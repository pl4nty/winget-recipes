const base = 'https://mirrors.ibiblio.org/flightgear/ftp';

const latest = (values: Iterable<string>) =>
	[...new Set(values)].sort(Anthelion.compareVersions).at(-1);

export default defineShard({
	strategy: async () => {
		const root = await Anthelion.ky(`${base}/`).text();
		const branch = latest([...root.matchAll(/release-(\d+\.\d+)\//g)].map((m) => m[1]!));
		if (!branch) throw new Error('No FlightGear release directory found');

		const listing = await Anthelion.ky(`${base}/release-${branch}/`).text();
		const version = latest(
			[...listing.matchAll(/flightgear-(\d+(?:\.\d+)+)-windows-amd64\.exe/g)].map((m) => m[1]!),
		);
		if (!version) throw new Error(`No FlightGear ${branch} Windows installer found`);

		return { version, data: { branch } };
	},
	urls: ({ version, data: { branch } }) => [
		`${base}/release-${branch}/flightgear-${version}-windows-amd64.exe`,
	],
});
