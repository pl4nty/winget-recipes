// Upstream versions carry a leading "V" (e.g. V1.2.5), which JSON shards strip.
export default defineShard({
	strategy: async () => {
		const page = await fetch('https://www.dji.com/downloads/softwares/assistant-dji-2').then(
			(response) => response.text(),
		);
		const {
			captures: { date, version },
		} = Anthelion.match(
			page,
			/dl\.djicdn\.com\/downloads\/dji_assistant\/(?<date>\d+)\/DJI\+Assistant\+2\+(?<version>\d+(?:\.\d+)+)\.exe/,
			'No DJI Assistant 2 installer found',
		);

		return { version: `V${version}`, data: { date, version } };
	},
	urls: ({ data: { date, version } }) => [
		`https://dl.djicdn.com/downloads/dji_assistant/${date}/DJI+Assistant+2+${version}.exe`,
	],
});
