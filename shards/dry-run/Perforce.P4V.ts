export default defineShard({
	strategy: async () => {
		const body = new URLSearchParams({
			message: JSON.stringify({
				actions: [
					{
						descriptor: 'apex://productDownloadController/ACTION$getDownloadProductAndAllReleaeses',
						params: { productName: 'Helix Visual Client (P4V)' },
						storable: true,
					},
				],
			}),
			'aura.context': JSON.stringify({ mode: 'PROD', app: 'siteforce:communityApp' }),
			'aura.token': 'null',
		});
		const { actions } = await Anthelion.ky
			.post(
				'https://portal.perforce.com/s/sfsites/aura?r=3&other.productDownload.getDownloadProductAndAllReleaeses=1',
				{ body, headers: { Origin: 'https://portal.perforce.com' } },
			)
			.json<{
				actions: Array<{
					returnValue: {
						releases: Array<{ Platform__c: string; current__c: boolean; Download_Link__c: string }>;
					};
				}>;
			}>();
		const links = ['MSI', 'EXE'].map(
			(type) =>
				actions[0]!.returnValue.releases.find(
					(release) => release.Platform__c === `Windows (x64) (${type})` && release.current__c,
				)!.Download_Link__c,
		);

		return { version: links[0]!, data: { links } };
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
