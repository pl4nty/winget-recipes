export default defineShard({
	strategy: async () => {
		const root = 'https://cloud.r-project.org/bin/windows/Rtools/';
		const index = await Anthelion.ky(root).text();
		const line = [...index.matchAll(/rtools(\d+)\//g)]
			.map(([, value]) => Number(value))
			.sort((a, b) => b - a)[0]!;
		const files = await Anthelion.ky(`${root}rtools${line}/files/`).text();
		const {
			groups: [build, revision],
		} = Anthelion.match(files, /href="rtools\d+-(\d+)-(\d+)\.exe"/, 'No Rtools installer found');

		return {
			version: `${String(line).replace(/(?=\d$)/, '.')}.${build}`,
			data: { line, file: `${build}-${revision}` },
		};
	},
	urls: [
		'https://cloud.r-project.org/bin/windows/Rtools/rtools{data.line}/files/rtools{data.line}-{data.file}.exe',
		'https://cloud.r-project.org/bin/windows/Rtools/rtools{data.line}/files/rtools{data.line}-aarch64-{data.file}.exe',
	],
});
