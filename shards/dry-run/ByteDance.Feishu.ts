export default defineShard({
	strategy: 'json',
	version: ({ version }) => {
		const {
			groups: [found],
		} = Anthelion.match(version, /-(\d+(?:\.\d+)+)-/i);
		return found;
	},
	json: {
		url: 'https://www.feishu.cn/api/downloads',
		path: 'versions.Windows.download_link',
	},
	urls: ['versions.Windows.download_link', 'versions.Windows_x64.download_link'],
});
