// The repo publishes a build every day and keeps only the last build of each month long term.
// Master (N-) builds are only attached to some releases, so take the newest build of a completed
// month that has one. The PackageVersion joins the build name with the autobuild date.
export default defineShard({
	strategy: async () => {
		const { data: releases } = await Anthelion.github.rest.repos.listReleases({
			owner: 'defisym',
			repo: 'FFmpeg-Builds-Win32',
			per_page: 100,
		});
		const builds = releases
			.filter(
				(release) =>
					!release.draft && /^autobuild-\d{4}-\d{2}-\d{2}-\d{2}-\d{2}$/.test(release.tag_name),
			)
			.sort((a, b) => b.tag_name.localeCompare(a.tag_name));
		const month = (tag: string) => tag.slice('autobuild-'.length, 'autobuild-YYYY-MM'.length);
		const current = new Date().toISOString().slice(0, 'YYYY-MM'.length);
		const monthly = builds.filter(
			(build, i) =>
				month(build.tag_name) < current &&
				(i === 0 || month(builds[i - 1]!.tag_name) !== month(build.tag_name)),
		);
		for (const release of monthly) {
			const asset = release.assets.find((item) =>
				/^ffmpeg-N-\d+-g[0-9a-f]+-win32-lgpl-shared\.zip$/.test(item.name),
			);
			if (!asset) continue;
			const build = /^ffmpeg-(N-\d+-g[0-9a-f]+)-/.exec(asset.name)![1];
			const date = release.tag_name
				.slice('autobuild-'.length, 'autobuild-YYYY-MM-DD'.length)
				.replaceAll('-', '');
			return { version: `${build}-${date}`, data: { asset } };
		}
		throw new Error('No master build found in monthly autobuild releases');
	},
	urls: ({ data: { asset } }) => [asset.browser_download_url],
});
