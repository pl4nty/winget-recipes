// Atlassian's download feeds mark Long Term Support releases as the "Enterprise" edition.
// The current feed holds only the newest feature release, so the latest LTS can be in the archived feed.
type Download = {
	edition: string;
	platform: string;
	version: string;
	zipUrl: string;
	releaseNotes?: string;
};

function lts(product: string) {
	return defineShard({
		strategy: async () => {
			const feeds = await Promise.all(
				['current', 'archived'].map((feed) =>
					fetch(`https://my.atlassian.com/download/feeds/${feed}/${product}.json`).then(
						(response) => response.json() as Promise<Download[]>,
					),
				),
			);
			const installers = feeds
				.flat()
				.filter(
					(download) =>
						download.edition === 'Enterprise' &&
						download.platform === 'Windows' &&
						download.zipUrl.endsWith('-x64.exe'),
				);
			const latest = installers
				.sort((a, b) => Anthelion.compareVersions(a.version, b.version))
				.at(-1);
			if (!latest) throw new Error(`No ${product} LTS Windows installer in the Atlassian feeds`);

			return { version: latest.version, data: { latest } };
		},
		urls: ({ data: { latest } }) => [latest.zipUrl],
		releaseNotes: ({ data: { latest } }) =>
			latest.releaseNotes ? { releaseNotesUrl: latest.releaseNotes } : {},
	});
}

export default {
	'Atlassian.Confluence': lts('confluence'),
	'Atlassian.JiraSoftwareLTS': lts('jira-software'),
	'Atlassian.ServiceManagementLTS': lts('jira-servicedesk'),
};
