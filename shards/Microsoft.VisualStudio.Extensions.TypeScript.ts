// Every TypeScript release is an extension of its own, for example "typescript-593".
export default defineShard({
	strategy: async () => {
		const { results } = await Anthelion.ky
			.post(
				'https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery?api-version=3.0-preview.1',
				{
					json: {
						filters: [{ criteria: [{ filterType: 18, value: 'TypeScriptTeam' }], pageSize: 100 }],
						flags: 914,
					},
				},
			)
			.json<{
				results: {
					extensions: { versions: { version: string; files: { source: string }[] }[] }[];
				}[];
			}>();
		const newest = results[0]!.extensions
			.flatMap(({ versions }) => versions.slice(0, 1))
			.map(({ version, files }) => ({
				version,
				url: files.find(({ source }) => /TypeScript_SDK_[\d.]+\.exe$/i.test(source))?.source,
			}))
			.filter(({ url }) => url)
			.sort((a, b) => Anthelion.compareVersions(b.version, a.version))[0]!;

		return { version: newest.version, data: { url: newest.url! } };
	},
	urls: ['{data.url}'],
});
