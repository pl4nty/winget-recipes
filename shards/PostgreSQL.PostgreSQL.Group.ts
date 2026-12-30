function postgres(major: string, files = ['windows-x64'], fixedVersion?: string) {
	return defineShard({
		strategy: async () => {
			const releases = await Anthelion.ky('https://www.postgresql.org/versions.json').json<
				{ major: string; latestMinor: string }[]
			>();
			const { latestMinor } = releases.find((release) => release.major === major)!;
			const link = (build: number, file: string) =>
				`https://get.enterprisedb.com/postgresql/postgresql-${major}.${latestMinor}-${build}-${file}.exe`;
			for (const build of [4, 3, 2, 1]) {
				const { ok } = await fetch(link(build, 'windows-x64'), { method: 'HEAD' });
				if (ok) {
					return {
						version: fixedVersion ?? `${major}.${latestMinor}-${build}`,
						data: {
							release: `${major}.${latestMinor}`,
							urls: files.map((file) => link(build, file)),
						},
					};
				}
			}
			throw new Error(`No PostgreSQL ${major} installer found`);
		},
		urls: ({ data: { urls } }) => urls,
		releaseNotesUrl: ({ data: { release } }) =>
			`https://www.postgresql.org/docs/release/${release}/`,
	});
}

export default {
	// winget-pkgs has only the major version for the releases up to 11
	'PostgreSQL.PostgreSQL.9': postgres('9.6', ['windows', 'windows-x64'], '9'),
	'PostgreSQL.PostgreSQL.10': postgres('10', ['windows', 'windows-x64'], '10'),
	'PostgreSQL.PostgreSQL.11': postgres('11', ['windows-x64'], '11'),
	'PostgreSQL.PostgreSQL.12': postgres('12'),
	'PostgreSQL.PostgreSQL.13': postgres('13'),
};
