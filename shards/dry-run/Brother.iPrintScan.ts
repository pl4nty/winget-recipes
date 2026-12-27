// The updater reports the latest version when asked about a minimal installed version
const body = `<?xml version="1.0" encoding="utf-8"?>
<RequestInfo xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema">
  <AppDownloaderSetting><AppId>IPSW</AppId><InspectMode>0</InspectMode></AppDownloaderSetting>
  <ModelInfo><Name>IPSWV2</Name><Spec>0804</Spec><AppInfo><Id>IPSW</Id><Version>1.0.0.0</Version></AppInfo></ModelInfo>
  <NeedResponse>1</NeedResponse>
</RequestInfo>`;

export default defineShard({
	strategy: async () => {
		const response = await fetch(
			'https://firmverup.brother.co.jp/KNE_APP_UPDATE/app_update.asmx/fileUpdate',
			{
				method: 'POST',
				headers: { 'Content-Type': 'text/xml' },
				body,
			},
		).then((r) => r.text());
		const version = /<LatestVersion>\s*(\d+(?:\.\d+)+)\s*<\/LatestVersion>/i.exec(response)?.[1];
		const url = /<Path>\s*(https:\/\/[^<\s]+\/iPrintScan-Setup-[\d_]+\.exe)\s*<\/Path>/i.exec(
			response,
		)?.[1];
		if (!version || !url) throw new Error('No iPrint&Scan update in the Brother response');

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
