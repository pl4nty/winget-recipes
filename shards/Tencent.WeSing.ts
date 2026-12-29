// kg.qq.com/index-pc.html reads its PC download links from this JSONP config
const config = 'https://y.gtimg.cn/music/common/upload/kgpcconfig/1168.js';

export default defineShard({
	strategy: async () => {
		const text = await fetch(config).then((response) => response.text());
		const json = text.slice(text.indexOf('(') + 1, text.lastIndexOf(')'));
		const url: string | undefined = JSON.parse(json)?.data?.data_121?.pc_download_url;
		if (!url) throw new Error('No WeSing PC download URL found');

		return { version: { source: 'product' }, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
	state: ({ data: { url } }) => url,
	releaseNotes: { releaseNotesUrl: 'https://kg.qq.com/index-pc.html' },
});
