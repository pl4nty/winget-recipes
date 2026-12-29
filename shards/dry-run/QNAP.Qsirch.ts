export default defineShard({
	strategy: async () => {
		const feed = await Anthelion.ky('https://update.qnap.com/SoftwareReleaseS.xml').text();
		const app = feed.slice(feed.indexOf('com.qnap.qsirchpcedition'));
		const {
			groups: [link, version, build],
		} = Anthelion.match(
			app,
			/(https:\/\/download\.qnap\.com\/[^\s<\]]*QsirchWin-RELEASE-PRODUCTION-v([\d.]+)-([\da-f]+)-\d+\.exe)/i,
		);

		return {
			version: `${version}.${build}`,
			data: { links: [link, link.replace('//download.qnap.com/', '//download.qnap.com.cn/')] },
		};
	},
	urls: ({ data: { links } }) => links,
});
