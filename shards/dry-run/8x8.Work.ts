export default defineShard({
	strategy: async () => {
		// The update API answers 500 unless JSON is accepted; "v0.0.0-0-0" asks for the newest GA build
		const response = await fetch(
			'https://cloud8.8x8.com/vos-update/public/api/v2/asset?application=work&channel=GA&platform=win32_x64&version=v0.0.0-0-0',
			{ headers: { accept: 'application/json' } },
		);
		const { version: tag } = (await response.json()) as { version: string };
		const [, version, build] = tag.match(/^v(\d+(?:\.\d+)+)-(\d+)-/i) ?? [];
		if (!version || !build) {
			throw new Error(`Unexpected 8x8 Work version ${tag}`);
		}
		const base = 'https://work-desktop-assets.8x8.com/prod-publish/ga';

		return { version, data: { base, build } };
	},
	urls: ({ version, data: { base, build } }) => [
		`${base}/work-64-msi-v${version}-${build}.msi`,
		`${base}/work-64-exe-v${version}-${build}.exe`,
	],
});
