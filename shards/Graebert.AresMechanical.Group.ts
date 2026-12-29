// Graebert's help-center articles list every service pack of a release (order varies between articles), so the
// highest build is picked. Upstream PackageVersion is <yy>.<sp>.<build> (from <yy>.<sp>.1.<build>).
const mechanical = (year: 2025 | 2026, article: string) => {
	const yy = year - 2000;
	return defineShard({
		strategy: async () => {
			const response = await fetch(`https://help.graebert.com/en/articles/${article}`);
			if (!response.ok) throw new Error(`Graebert help article returned HTTP ${response.status}`);
			const html = await response.text();
			const regex = new RegExp(
				String.raw`files\.graebert\.com/aresmechanical/(${yy}\.(\d+)\.1\.(\d+)/ARES_M_${year}_SP\d+_${yy}\.\d+\.1\.\d+_\d+_x64\.exe)`,
				'g',
			);
			const latest = [...html.matchAll(regex)]
				.map(([, path, sp, build]) => ({ version: `${yy}.${sp}.${build}`, path: path! }))
				.sort((a, b) => Anthelion.compareVersions(a.version, b.version))
				.at(-1);
			if (!latest)
				throw new Error(`No ARES Mechanical ${year} x64 installer links in the help article`);

			return { version: latest.version, data: { latest } };
		},
		urls: ({ data: { latest } }) => [`https://files.graebert.com/aresmechanical/${latest.path}`],
		releaseNotes: {
			releaseNotesUrl: 'https://help.graebert.com/en/collections/3612689-release-notes',
		},
	});
};

export default {
	'Graebert.AresMechanical.2025': mechanical(
		2025,
		'9196833-download-links-of-ares-mechanical-2025',
	),
	'Graebert.AresMechanical.2026': mechanical(
		2026,
		'11080724-download-links-of-ares-mechanical-2026',
	),
};
