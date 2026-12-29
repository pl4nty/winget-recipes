// Upstream keeps the leading "v" in PackageVersion (v6), which JSON shards
// always strip. Tags look like v6-Chinese-v2; the version is the leading vN part.
export default defineShard({
	strategy: async () => {
		const response = await fetch('https://github.com/DuckDuckStudio/osukps/releases/latest', {
			method: 'HEAD',
			redirect: 'manual',
		});
		const location = response.headers.get('location') ?? '';
		const {
			captures: { tag, version },
		} = Anthelion.match(
			location,
			/\/releases\/tag\/(?<tag>(?<version>v\d+(?:\.\d+)*)(?:-[^/]+)?)$/,
			'No stable osukps release found',
		);

		return { version, data: { tag, version } };
	},
	version: ({ data: { version } }) => version!,
	urls: ({ data: { tag, version } }) => [
		`https://github.com/DuckDuckStudio/osukps/releases/download/${tag}/osukps_setup_zh-CN_${version}.exe`,
	],
});
