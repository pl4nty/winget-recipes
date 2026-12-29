export default defineShard({
	strategy: async () => {
		const feed = await Anthelion.ky('https://apps.netdocuments.com/apps/appVersions.xml').text();
		const {
			groups: [entry],
		} = Anthelion.match(
			feed,
			/<InstallerPackageInfo>([^]*?<id>ndOffice<\/id>[^]*?)<\/InstallerPackageInfo>/,
		);
		const {
			groups: [version],
		} = Anthelion.match(
			entry.slice(entry.lastIndexOf('<InstallerPackageInfo>') + 1),
			/<version>([\d.]+)</,
		);

		return {
			version,
			data: {
				links: [
					`https://apps.netdocuments.com/apps/ndOffice/ndOfficeSetup-${version.split('.').slice(0, 3).join('.')}.zip`,
				],
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
