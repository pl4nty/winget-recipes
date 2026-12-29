const languages = [
	['en', ''],
	['de', '_DE'],
	['es', '_ES'],
	['fr', '_FR'],
	['jp', '_JP'],
] as const;

// The download page names the current release and lists the older ones newest first (2025r2sp1, 2025r2).
// The package version is the MSI version, which the setup's file version shows in another form: 27.2.1.7 is 2025.02.01.07, and 27.2.1.0 is 2025.02.01.
export const altova = (
	page: string,
	file: string,
	year: number,
	{
		folders = languages as ReadonlyArray<readonly [string, string]>,
		architectures = ['', '_x64'],
		build = true,
	} = {},
) =>
	defineShard({
		strategy: async () => {
			const {
				groups: [release],
			} = Anthelion.match(
				await Anthelion.ky(`https://www.altova.com/${page}/download`).text(),
				new RegExp(
					`(?:<option value="|name="Release" value="|which is Version )(${year}(?:r\\d+)?(?:sp\\d+)?)\\b`,
					'i',
				),
				`No ${year} release on the ${page} download page`,
			);
			const name = `${file}${release.replace('r', 'rel')}`;
			const urls = folders.flatMap(([folder, suffix]) =>
				architectures.map(
					(architecture) =>
						`https://cdn.sw.altova.com/v${release}/${folder}/${name}${architecture}${suffix}.exe`,
				),
			);
			const { versions } = await Anthelion.komac.analyzeInstaller(urls[0]!);
			if (!versions.file) throw new Error(`No file version in ${urls[0]}`);
			const [, r, sp, number] = versions.file.split('.');
			const parts = [r, sp, ...(build && number !== '0' ? [number] : [])];

			return {
				version: [year, ...parts.map((part) => part!.padStart(2, '0'))].join('.'),
				data: { urls },
			};
		},
		urls: ({ data: { urls } }) => urls,
		releaseNotes: { releaseNotesUrl: 'https://www.altova.com/support/release-notes' },
	});

export const altovaServer = (page: string, file: string, year: number) =>
	altova(page, file, year, { folders: [['multi-lingual', '']] });
