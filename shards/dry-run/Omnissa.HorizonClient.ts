export default defineShard({
	strategy: async () => {
		const api = 'https://customerconnect.omnissa.com/channel/public/api/v1.0';
		const { dlgEditionsLists } = await Anthelion.ky(
			`${api}/products/getRelatedDLGList?category=virtual_desktop_and_apps&product=omnissa_horizon_clients&version=8&dlgType=PRODUCT_BINARY`,
		).json<{
			dlgEditionsLists: Array<{
				name: string;
				dlgList: Array<{ code: string; productId: string; releasePackageId: string }>;
			}>;
		}>();
		const { code, productId, releasePackageId } = dlgEditionsLists.find(
			({ name }) => name === 'Omnissa Horizon Client for Windows',
		)!.dlgList[0]!;
		const {
			downloadFiles: [file],
		} = await Anthelion.ky(
			`${api}/dlg/details?downloadGroup=${code}&productId=${productId}&rPId=${releasePackageId}`,
		).json<{ downloadFiles: Array<{ version: string; thirdPartyDownloadUrl: string }> }>();
		const {
			groups: [version],
		} = Anthelion.match(file!.thirdPartyDownloadUrl, /-(\d+\.\d+\.\d+)-/);

		return { version, data: { links: [file!.thirdPartyDownloadUrl] } };
	},
	urls: ({ data: { links } }) => links,
});
