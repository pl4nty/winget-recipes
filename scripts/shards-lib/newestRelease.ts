interface Options {
	owner: string;
	repo: string;
	/** Tag of the releases to use. */
	tag?: RegExp;
	/** Names of the installers. */
	asset: RegExp;
	/** Reads the version (group 1) from the tag or from the installer names. */
	version: { tag: RegExp } | { asset: RegExp };
}

/**
 * Finds the highest version in a repo's 100 newest releases that has the installers. For repos where
 * `latest` is another product or has no installer, or where only the file name gives the version.
 */
export const newestRelease = async ({ owner, repo, tag, asset, version }: Options) => {
	const { data: releases } = await Anthelion.github.rest.repos.listReleases({
		owner,
		repo,
		per_page: 100,
	});
	const [newest] = releases
		.filter(({ draft, tag_name }) => !draft && (!tag || tag.test(tag_name)))
		.flatMap(({ tag_name, assets, html_url }) => {
			const installers = assets.filter(({ name }) => asset.test(name));
			const read = (name: string) =>
				('tag' in version ? version.tag.exec(tag_name) : version.asset.exec(name))?.[1] ?? '';

			return [...Map.groupBy(installers, ({ name }) => read(name))]
				.filter(([found]) => found)
				.map(([found, files]) => ({
					version: found,
					data: {
						releaseNotesUrl: html_url,
						urls: files.map((file) => file.browser_download_url),
					},
				}));
		})
		.sort((a, b) => Anthelion.compareVersions(b.version, a.version));
	if (!newest) throw new Error(`No release of ${owner}/${repo} has a matching installer`);

	return newest;
};
