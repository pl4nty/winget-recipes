// Latest version of a package in microsoft/winget-pkgs, for update endpoints that need the current version.
export async function latestUpstreamVersion(packageIdentifier: string) {
	const path = `manifests/${packageIdentifier[0]!.toLowerCase()}/${packageIdentifier.replaceAll('.', '/')}`;
	const { data } = await Anthelion.github.rest.repos.getContent({
		owner: 'microsoft',
		repo: 'winget-pkgs',
		path,
	});
	if (!Array.isArray(data)) throw new Error(`${path} is not a folder`);
	const [latest] = data
		.filter(({ type, name }) => type === 'dir' && /^\d/.test(name))
		.map(({ name }) => name)
		// compareVersions sees no difference between versions like 2026-2.04 and 2027-1.04.
		.sort(
			(a, b) => Anthelion.compareVersions(b, a) || b.localeCompare(a, undefined, { numeric: true }),
		);
	if (!latest) throw new Error(`No versions in ${path}`);
	return latest;
}
