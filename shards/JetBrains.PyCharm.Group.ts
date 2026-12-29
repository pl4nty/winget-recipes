type Release = {
	version: string;
	notesLink?: string;
	downloads: Record<string, { link: string } | undefined>;
};
const notes = (releaseNotesUrl: string) => {
	const article = /\/articles\/([^/]+)/.exec(releaseNotesUrl)?.[1];
	if (!article) return { releaseNotesUrl };
	return {
		source: 'json' as const,
		sourceUrl: `https://youtrack.jetbrains.com/api/articles/${article}?fields=content`,
		path: 'content',
		nestedSource: 'markdown' as const,
		cleanup: false,
		releaseNotesUrl,
	};
};

export default {
	// YouTrack serves the release notes article body as Markdown through its REST API.
	// PyCharm Community was folded into the unified PyCharm in 2025.3; the PCC
	// feed now also lists unified builds, so keep only Community Edition installers.
	'JetBrains.PyCharm.Community': defineShard({
		strategy: async () => {
			const { PCC: releases }: { PCC: Release[] } = await fetch(
				'https://data.services.jetbrains.com/products/releases?code=PCC&type=release',
			).then((response) => response.json());

			const release = releases.find((release) =>
				release.downloads.windows?.link.includes('/pycharm-community-'),
			);
			if (!release?.downloads.windows || !release.downloads.windowsARM64) {
				throw new Error('No PyCharm Community Edition release found');
			}
			const { windows, windowsARM64 } = release.downloads;

			return { version: release.version, data: { windows, windowsARM64, release } };
		},
		urls: ({ data: { windows, windowsARM64 } }) => [windows.link, windowsARM64.link],
		releaseNotes: ({ data: { release } }) => (release.notesLink ? notes(release.notesLink) : {}),
	}),
	'JetBrains.PyCharm.Professional': defineShard({
		strategy: 'json',
		json: {
			url: 'https://data.services.jetbrains.com/products/releases?code=PCP&latest=true&type=release',
			path: 'PCP.0.version',
		},
		urls: ['PCP.0.downloads.windows.link', 'PCP.0.downloads.windowsARM64.link'],
		releaseNotes: {
			source: 'json',
			sourceUrl:
				'https://data.services.jetbrains.com/products/releases?code=PCP&latest=true&type=release',
			path: 'PCP.0.whatsnew',
			nestedSource: 'html',
			releaseNotesUrl: '{data.PCP.0.notesLink}',
			cleanup: false,
		},
	}),
};
