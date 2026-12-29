function aresMechanical(id: string, year: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://help.graebert.com/en/articles/${id}-download-links-of-ares-mechanical-${year}`,
			regex: new RegExp(
				String.raw`files\.graebert\.com\/aresmechanical\/(?<dir>(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+))\/(?<file>ARES_M_${year}_SP[\d.]+_[\d.]+_\d+)_x64\.exe`,
				'i',
			),
		},
		version: '{captures.y}.{captures.sp}.{captures.b}',
		urls: ['https://files.graebert.com/aresmechanical/{captures.dir}/{captures.file}_x64.exe'],
	});
}

export default {
	'Graebert.AresMechanical.2022': aresMechanical('7949329', '2022'),
	'Graebert.AresMechanical.2023': aresMechanical('7949359', '2023'),
	'Graebert.AresMechanical.2024': aresMechanical('7936954', '2024'),
	// Graebert's help-center article lists every ARES Mechanical 2025 service pack (order varies between articles),
	// so the highest build is picked. Upstream PackageVersion is <yy>.<sp>.<build> (from <yy>.<sp>.1.<build>).
	'Graebert.AresMechanical.2025': defineShard({
		strategy: async () => {
			const article =
				'https://help.graebert.com/en/articles/9196833-download-links-of-ares-mechanical-2025';
			const response = await fetch(article);
			if (!response.ok) throw new Error(`Graebert help article returned HTTP ${response.status}`);
			const html = await response.text();
			const builds = [
				...html.matchAll(
					/files\.graebert\.com\/aresmechanical\/(25)\.(\d+)\.1\.(\d+)\/(ARES_M_2025_SP\d+_25\.\d+\.1\.\d+_\d+)_x64\.exe/g,
				),
			].map((m) => ({
				version: `${m[1]}.${m[2]}.${m[3]}`,
				sp: Number(m[2]),
				build: Number(m[3]),
				path: `${m[1]}.${m[2]}.1.${m[3]}/${m[4]}_x64.exe`,
			}));
			if (builds.length === 0)
				throw new Error('No ARES Mechanical 2025 x64 installer links in the help article');
			const latest = builds.reduce((a, b) =>
				b.sp > a.sp || (b.sp === a.sp && b.build > a.build) ? b : a,
			);

			return { version: latest.version, data: { latest } };
		},
		urls: ({ data: { latest } }) => [`https://files.graebert.com/aresmechanical/${latest.path}`],
		releaseNotes: {
			releaseNotesUrl: 'https://help.graebert.com/en/collections/3612689-release-notes',
		},
	}),
	'Graebert.AresMechanical.2027': defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: ['https://www.graebert.com/getaresmechanicalforwin64'],
			regex:
				/\/aresmechanical\/(?:20)?(?<y>\d\d)\.(?<sp>\d+)\.\d+\.(?<b>\d+)\/ARES_M_2027_SP[\d.]+_[\d.]+_\d+_x64\.exe$/i,
		},
		version: '{captures.y}.{captures.sp}.{captures.b}',
		releaseNotes: {
			releaseNotesUrl: 'https://help.graebert.com/en/collections/3612689-release-notes',
		},
	}),
};
