const repo = 'AChep/keyguard-app';

export default defineShard({
	strategy: async () => {
		// Release tags are dates (r20261130); the app version lives in the tagged version catalog
		const response = await fetch(`https://github.com/${repo}/releases/latest`, {
			method: 'HEAD',
			redirect: 'manual',
		});
		const tag = /\/releases\/tag\/([^/?#]+)$/i.exec(response.headers.get('location') ?? '')?.[1];
		if (!tag) throw new Error('Latest Keyguard release tag not found');

		const catalog = await fetch(
			`https://raw.githubusercontent.com/${repo}/${tag}/gradle/libs.versions.toml`,
		).then((r) => r.text());
		const version = /^appVersionName\s*=\s*"(\d+(?:\.\d+)+)"/im.exec(catalog)?.[1];
		if (!version) throw new Error('appVersionName not found');

		const base = `https://github.com/${repo}/releases/download/${tag}`;
		return { version, data: { base } };
	},
	urls: ({ version, data: { base } }) => [
		`${base}/Keyguard-${version}.msi`,
		`${base}/Keyguard-${version}-aarch64.msi`,
	],
});
