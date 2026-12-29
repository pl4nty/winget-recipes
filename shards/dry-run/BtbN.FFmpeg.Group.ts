// The repo publishes a build every day and keeps only the last build of each month long term.
// Upstream follows those monthly builds, so take the newest build of the last completed month.
const ffmpeg = (variant: string, branch?: string, targets = ['win64', 'winarm64']) => {
	const source = branch
		? `n(${RegExp.escape(branch)}(?:\\.\\d+)?)(?:-\\d+-g[\\da-f]+)?`
		: '(N-\\d+-g[\\da-f]+)';
	const suffix = branch ? `-${RegExp.escape(branch)}` : '';

	return defineShard({
		strategy: async () => {
			const pages = await Promise.all(
				[1, 2].map((page) =>
					Anthelion.github.rest.repos.listReleases({
						owner: 'FFmpeg-Builds',
						repo: 'FFmpeg-Builds',
						per_page: 100,
						page,
					}),
				),
			);
			const month = new Date().toISOString().slice(0, 'YYYY-MM'.length);
			const builds = pages
				.flatMap(({ data }) => data)
				.filter(({ tag_name }) => /^autobuild-\d{4}-\d{2}-\d{2}-/.test(tag_name))
				.filter(
					({ tag_name }) => tag_name.slice('autobuild-'.length).slice(0, month.length) < month,
				)
				.sort((a, b) => b.tag_name.localeCompare(a.tag_name));

			for (const { tag_name, assets } of builds) {
				const files = targets.flatMap((target) => {
					const regex = new RegExp(`^ffmpeg-${source}-${target}-${variant}${suffix}\\.zip$`);
					const asset = assets.find(({ name }) => regex.test(name));
					return asset
						? [{ link: asset.browser_download_url, version: regex.exec(asset.name)![1]! }]
						: [];
				});
				if (files.length !== targets.length) continue;

				const date = tag_name
					.slice('autobuild-'.length, 'autobuild-YYYY-MM-DD'.length)
					.replaceAll('-', '');
				return {
					version: `${files[0]!.version}-${date}`,
					data: { links: files.map(({ link }) => link) },
				};
			}

			throw new Error(`No monthly build with ${variant} ${branch ?? ''}`);
		},
		urls: ({ data: { links } }) => links,
	});
};

export default {
	'BtbN.FFmpeg.GPL': ffmpeg('gpl'),
	'BtbN.FFmpeg.GPL.5.1': ffmpeg('gpl', '5.1', ['win64']),
	'BtbN.FFmpeg.GPL.6.1': ffmpeg('gpl', '6.1', ['win64']),
	'BtbN.FFmpeg.GPL.7.1': ffmpeg('gpl', '7.1'),
	'BtbN.FFmpeg.GPL.8.0': ffmpeg('gpl', '8.0'),
	'BtbN.FFmpeg.GPL.8.1': ffmpeg('gpl', '8.1'),
	'BtbN.FFmpeg.GPL.9.0': ffmpeg('gpl', '9.0'),
	'BtbN.FFmpeg.GPL.9.1': ffmpeg('gpl', '9.1'),
	'BtbN.FFmpeg.GPL.Shared': ffmpeg('gpl-shared'),
	'BtbN.FFmpeg.GPL.Shared.5.1': ffmpeg('gpl-shared', '5.1', ['win64']),
	'BtbN.FFmpeg.GPL.Shared.6.1': ffmpeg('gpl-shared', '6.1', ['win64']),
	'BtbN.FFmpeg.GPL.Shared.7.1': ffmpeg('gpl-shared', '7.1'),
	'BtbN.FFmpeg.GPL.Shared.8.0': ffmpeg('gpl-shared', '8.0'),
	'BtbN.FFmpeg.GPL.Shared.8.1': ffmpeg('gpl-shared', '8.1'),
	'BtbN.FFmpeg.GPL.Shared.9.0': ffmpeg('gpl-shared', '9.0'),
	'BtbN.FFmpeg.LGPL': ffmpeg('lgpl'),
	'BtbN.FFmpeg.LGPL.5.1': ffmpeg('lgpl', '5.1', ['win64']),
	'BtbN.FFmpeg.LGPL.6.1': ffmpeg('lgpl', '6.1', ['win64']),
	'BtbN.FFmpeg.LGPL.7.1': ffmpeg('lgpl', '7.1'),
	'BtbN.FFmpeg.LGPL.8.0': ffmpeg('lgpl', '8.0'),
	'BtbN.FFmpeg.LGPL.8.1': ffmpeg('lgpl', '8.1'),
	'BtbN.FFmpeg.LGPL.9.0': ffmpeg('lgpl', '9.0'),
	'BtbN.FFmpeg.LGPL.9.1': ffmpeg('lgpl', '9.1'),
	'BtbN.FFmpeg.LGPL.Shared': ffmpeg('lgpl-shared'),
	'BtbN.FFmpeg.LGPL.Shared.5.1': ffmpeg('lgpl-shared', '5.1', ['win64']),
	'BtbN.FFmpeg.LGPL.Shared.6.1': ffmpeg('lgpl-shared', '6.1', ['win64']),
	'BtbN.FFmpeg.LGPL.Shared.7.1': ffmpeg('lgpl-shared', '7.1'),
	'BtbN.FFmpeg.LGPL.Shared.8.0': ffmpeg('lgpl-shared', '8.0'),
	'BtbN.FFmpeg.LGPL.Shared.8.1': ffmpeg('lgpl-shared', '8.1'),
	'BtbN.FFmpeg.LGPL.Shared.9.0': ffmpeg('lgpl-shared', '9.0'),
};
