// The installer name carries only major.minor and is reused across builds; the build version comes
// from the installer, so the installer name plus its ETag is the update state.
const barbecana = (page: string, regex: RegExp) =>
	defineShard({
		strategy: async () => {
			const options = { timeout: 60_000, retry: 3 };
			const html = await Anthelion.ky(`https://www.barbecana.com/${page}/`, options).text();
			const {
				groups: [file],
			} = Anthelion.match(html, regex, `No installer link found on ${page}`);
			const url = `https://www.barbecana.com/_downloads/${file}`;
			const { headers } = await Anthelion.ky.head(url, options);

			return {
				version: { source: 'product' },
				data: { state: `${file} ${headers.get('etag') ?? headers.get('last-modified')}`, url },
			};
		},
		state: ({ data: { state } }) => state,
		urls: ({ data: { url } }) => [url],
		replace: true,
	});

export default {
	'IntraManagementSoftware&Tech.FullMonteMSP': barbecana(
		'full-monte/full-monte-download-msp',
		/Full Install[^<]*<a href="[^"]*\/_downloads\/(FullMonteMSP\d+\.exe)"/i,
	),
	'IntraManagementSoftware&Tech.ScheduleInspector': barbecana(
		'schedule-inspector/schedule-inspector-download',
		/href="[^"]*\/_downloads\/(ScheduleInspector\d+\.exe)">Download Schedule Inspector/i,
	),
};
