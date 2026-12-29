// The repo publishes a build every day and keeps only the last build of each month long term.
// Upstream follows those monthly builds, so take the newest build of the last completed month.
function release(regex: RegExp) {
	return defineShard({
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
			const release = builds.find((build) => month(build.tag_name) < current);
			if (!release) throw new Error('No autobuild release from a completed month found');

			const asset = release.assets.find((asset) => regex.test(asset.name));
			if (!asset) throw new Error(`No asset matches ${regex} on ${release.tag_name}`);
			const {
				groups: [ffmpeg],
			} = Anthelion.match(asset.name, /^ffmpeg-n(\d+(?:\.\d+)+)-/i);
			const {
				groups: [year, mon, day],
			} = Anthelion.match(release.tag_name, /^autobuild-(\d{4})-(\d{2})-(\d{2})-/);

			return { version: `${ffmpeg}-${year}${mon}${day}`, data: { asset, release } };
		},
		urls: ({ data: { asset } }) => [asset.browser_download_url],
		releaseNotes: ({ data: { release } }) => ({ releaseNotesUrl: release.html_url }),
	});
}

// The repo publishes a build every day and keeps only the last build of each month long term.
// Master (N-) builds are only attached to some releases, so take the newest build of a completed
// month that has one. The PackageVersion joins the build name with the autobuild date.
function master(license: string) {
	return defineShard({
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
					new RegExp(String.raw`^ffmpeg-N-\d+-g[0-9a-f]+-win32-${license}\.zip$`).test(item.name),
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
}

const owner = 'defisym';
const repo = 'FFmpeg-Builds-Win32';

// The repo publishes a build every day but keeps only the last build of each month
// (older daily releases are deleted), and upstream tracks those month-end builds.
// PackageVersion is the FFmpeg release from the asset name plus the build date.
function monthEnd(license: string) {
	const asset = new RegExp(
		String.raw`^ffmpeg-n(\d+\.\d+(?:\.\d+)*)-\d+-g[0-9a-f]+-win32-${license}-8\.1\.zip$`,
	);
	return defineShard({
		strategy: async () => {
			const { data: releases } = await Anthelion.github.rest.repos.listReleases({
				owner,
				repo,
				per_page: 100,
			});
			for (const release of releases) {
				const date = /^autobuild-(\d{4})-(\d{2})-(\d{2})-\d{2}-\d{2}$/.exec(release.tag_name);
				if (release.draft || release.prerelease || !date) continue;
				const [, year, month, day] = date;
				const lastDay = new Date(Date.UTC(Number(year), Number(month), 0)).getUTCDate();
				if (Number(day) !== lastDay) continue;
				const file = release.assets.find(({ name }) => asset.test(name));
				if (!file) continue;
				const ffmpeg = asset.exec(file.name)![1];
				return { version: `${ffmpeg}-${year}${month}${day}`, data: { file, release } };
			}
			throw new Error(`No month-end FFmpeg 8.1 ${license} build found`);
		},
		urls: ({ data: { file } }) => [file.browser_download_url],
		releaseNotes: ({ data: { release } }) => ({
			source: 'github',
			owner,
			repo,
			tag: release.tag_name,
			cleanup: false,
		}),
	});
}

export default {
	'Defisym.FFmpeg.GPL': master('gpl'),
	'Defisym.FFmpeg.GPL.7.1': release(/^ffmpeg-n7\.1\.\d+-\d+-g[0-9a-f]+-win32-gpl-7\.1\.zip$/i),
	'Defisym.FFmpeg.GPL.8.1': release(
		/^ffmpeg-n8\.1(?:\.\d+)?(?:-\d+-g[0-9a-f]+)?-win32-gpl-8\.1\.zip$/i,
	),
	'Defisym.FFmpeg.GPL.Shared': master('gpl-shared'),
	'Defisym.FFmpeg.GPL.Shared.7.1': release(
		/^ffmpeg-n7\.1\.\d+-\d+-g[0-9a-f]+-win32-gpl-shared-7\.1\.zip$/i,
	),
	'Defisym.FFmpeg.GPL.Shared.8.1': monthEnd('gpl-shared'),
	'Defisym.FFmpeg.LGPL': master('lgpl'),
	'Defisym.FFmpeg.LGPL.7.1': release(/^ffmpeg-n7\.1\.\d+-\d+-g[0-9a-f]+-win32-lgpl-7\.1\.zip$/i),
	'Defisym.FFmpeg.LGPL.8.1': release(
		/^ffmpeg-n8\.1(?:\.\d+)?(?:-\d+-g[0-9a-f]+)?-win32-lgpl-8\.1\.zip$/i,
	),
	'Defisym.FFmpeg.LGPL.Shared': master('lgpl-shared'),
	'Defisym.FFmpeg.LGPL.Shared.7.1': release(
		/^ffmpeg-n7\.1\.\d+-\d+-g[0-9a-f]+-win32-lgpl-shared-7\.1\.zip$/i,
	),
	'Defisym.FFmpeg.LGPL.Shared.8.1': monthEnd('lgpl-shared'),
};
