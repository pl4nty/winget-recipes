export default defineShard({
	strategy: async () => {
		const base = 'https://packages.lithnet.io';
		const { Products } = await Anthelion.ky(`${base}/manifests/products.json`).json<{
			Products: Array<{
				Id: string;
				ReleaseLines: Array<{
					Components: Array<{ Id: string; Artifacts: Array<{ Id: string; ManifestPath: string }> }>;
				}>;
			}>;
		}>();
		const artifacts = Products.find(
			({ Id }) => Id === 'access-manager',
		)!.ReleaseLines[0]!.Components.find(({ Id }) => Id === 'agent')!.Artifacts;
		const releases = await Promise.all(
			['agent-win-x64', 'agent-win-arm64'].map((id) =>
				Anthelion.ky(
					`${base}/${artifacts.find(({ Id }) => Id === id)!.ManifestPath}/prod.manifest.json.lnk`,
				).json<{ CurrentVersion: string; Assets: Array<{ Description: string; Uri: string }> }>(),
			),
		);

		return {
			version: releases[0]!.CurrentVersion,
			data: {
				links: releases.map(
					({ Assets }) =>
						`${base}/${Assets.find(({ Description }) => Description === 'Windows Agent MSI')!.Uri}`,
				),
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
