// The version API rejects requests that do not come from Alipay's open platform, so it needs a Referer header.
const api =
	'https://ideservice.alipay.com/ide/api/pluginVersion.json?platform=win&clientType=assistant';

export default defineShard({
	strategy: async () => {
		const response = await fetch(api, { headers: { Referer: 'https://openhome.alipay.com' } });
		if (!response.ok) throw new Error(`${api} answered ${response.status}`);
		const { baseResponse } = (await response.json()) as {
			baseResponse?: { data?: { versionName?: string; downloadUrl?: string } };
		};
		const version = baseResponse?.data?.versionName;
		const url = baseResponse?.data?.downloadUrl;
		if (!version || !url) throw new Error('No version or download URL in the Alipay response');

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
