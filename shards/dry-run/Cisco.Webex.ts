export default defineShard({
	strategy: async () => {
		const manifests = await Promise.all(
			['win-64', 'win-arm-64'].map(
				async (model) =>
					(
						await Anthelion.ky(
							`https://client-upgrade-a.wbx2.com/client-upgrade/api/v1/webexteamsdesktop/upgrade/@me?channel=gold&model=${model}&r=AC805C72-1377-4FE6-B272-1FB4417B50B7`,
						).json<{ manifest: { version: string; manualInstallPackageLocation: string } }>()
					).manifest,
			),
		);

		return {
			version: manifests[0]!.version,
			data: { links: manifests.map((manifest) => manifest.manualInstallPackageLocation) },
		};
	},
	urls: ({ data: { links } }) => links,
});
