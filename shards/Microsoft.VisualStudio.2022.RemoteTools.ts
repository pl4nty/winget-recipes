// The release channel gives the version; the aka.ms links redirect to that release's installers.
const ARCHITECTURES = { x86: 'x86', amd64: 'x64', arm64: 'arm64' } as const;

export default defineShard({
	strategy: async () => {
		const channel: { info: { productDisplayVersion: string } } = await fetch(
			'https://aka.ms/vs/17/release/channel',
		).then((response) => response.json());
		const version = channel.info.productDisplayVersion;
		const urls = await Promise.all(
			Object.entries(ARCHITECTURES).map(async ([name, architecture]) => {
				const response = await fetch(
					`https://aka.ms/vs/17/release/RemoteTools.${name}ret.enu.exe`,
					{
						method: 'HEAD',
						redirect: 'manual',
					},
				);
				const url = response.headers.get('location');
				if (!url?.startsWith('https://download.visualstudio.microsoft.com/')) {
					throw new Error(`No Remote Tools ${version} installer redirect for ${name}`);
				}
				return { url, overrides: { Architecture: architecture } };
			}),
		);

		return { version, data: { urls } };
	},
	urls: ({ data: { urls } }) => urls,
	replace: true,
});
