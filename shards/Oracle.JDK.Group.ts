function jdk(page: string, major: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: `https://www.oracle.com/java/technologies/javase/${page}-archive-downloads.html`,
			regex: new RegExp(
				String.raw`\/java\/${major}\/archive\/jdk-(${major}\.\d+\.\d+)_windows-x64_bin\.msi`,
				'i',
			),
		},
		version: '{version}.0',
		urls: [`https://download.oracle.com/java/${major}/archive/jdk-{version}_windows-x64_bin.msi`],
		releaseNotes: {
			releaseNotesUrl:
				'https://www.oracle.com/java/technologies/javase/{version|.|-}-relnotes.html',
		},
	});
}

function jdkPageMatch(page: string, major: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.oracle.com/java/technologies/javase/${page}-archive-downloads.html`,
			regex: new RegExp(
				String.raw`download\.oracle\.com\/java\/${major}\/archive\/jdk-(?<version>${major}\.\d+\.\d+)_windows-x64_bin\.msi`,
				'i',
			),
		},
		version: '{version}.0',
		urls: [
			`https://download.oracle.com/java/${major}/archive/jdk-{version}_windows-x64_bin.msi`,
			`https://download.oracle.com/java/${major}/archive/jdk-{version}_windows-x64_bin.exe`,
		],
	});
}

export default {
	'Oracle.JDK.18': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.oracle.com/java/technologies/javase/jdk18-archive-downloads.html',
			regex: /\/java\/18\/archive\/jdk-(18\.\d+(?:\.\d+)+)_windows-x64_bin\.msi/i,
		},
		urls: ['https://download.oracle.com/java/18/archive/jdk-{version}_windows-x64_bin.msi'],
		releaseNotes: {
			releaseNotesUrl:
				'https://www.oracle.com/java/technologies/javase/{version|.|-}-relnotes.html',
		},
	}),
	'Oracle.JDK.19': jdk('jdk19', '19'),
	'Oracle.JDK.20': jdkPageMatch('jdk20', '20'),
	// JDK 21 updates after 21.0.12 moved to the OTN license (sign-in required), so the free builds are
	// the ones on the JDK 21 archive page. The package version is the Oracle version padded to four
	// parts (21.0.12 -> 21.0.12.0, 21.0.12.1 stays as is), matching the existing manifests.
	'Oracle.JDK.21': defineShard({
		strategy: async () => {
			const page = await Anthelion.ky(
				'https://www.oracle.com/java/technologies/javase/jdk21-archive-downloads.html',
				{
					timeout: 60_000,
				},
			).text();
			const versions = [
				...page.matchAll(
					/download\.oracle\.com\/java\/21\/archive\/jdk-(21\.\d+\.\d+(?:\.\d+)?)_windows-x64_bin\.msi/g,
				),
			].map((m) => m[1]!);
			const latest = versions.sort(Anthelion.compareVersions).at(-1);
			if (!latest) {
				throw new Error('No JDK 21 Windows x64 MSI found on the archive page');
			}
			const parts = latest.split('.');
			const version = [...parts, ...Array(Math.max(0, 4 - parts.length)).fill('0')].join('.');

			return { version, data: { latest } };
		},
		urls: ({ data: { latest } }) => [
			`https://download.oracle.com/java/21/archive/jdk-${latest}_windows-x64_bin.msi`,
			`https://download.oracle.com/java/21/archive/jdk-${latest}_windows-x64_bin.exe`,
		],
	}),
	'Oracle.JDK.22': jdkPageMatch('jdk22', '22'),
	'Oracle.JDK.23': jdk('jdk23', '23'),
	'Oracle.JDK.24': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.oracle.com/java/technologies/javase/jdk24-archive-downloads.html',
			regex: /\/java\/24\/archive\/jdk-(24(?:\.\d+)*)_windows-x64_bin\.msi/i,
		},
		version: '{version}.0',
		urls: ['https://download.oracle.com/java/24/archive/jdk-{version}_windows-x64_bin.msi'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.oracle.com/java/technologies/javase/24-relnote-issues.html',
		},
	}),
};
