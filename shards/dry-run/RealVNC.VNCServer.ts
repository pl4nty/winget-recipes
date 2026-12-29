import { sortVersions } from 'anthelion/strategies';

// realvnc.com blocks the bot, so read the newest release from the help center's release notes. The manifests use
// 7.20.0.14 for the installer's product version "7.20.0 (r14)".
export default defineShard({
	strategy: async () => {
		const { version: release } = await sortVersions({
			url: 'https://help.realvnc.com/api/v2/help_center/en-us/sections/26441349091101/articles.json?per_page=100&sort_by=created_at&sort_order=desc',
			regex: /"title":"RealVNC Server (?:[\d.]+ ?\/ ?)?(\d+(?:\.\d+)+)"/,
		});
		const url = `https://downloads.realvnc.com/download/file/vnc.files/VNC-Server-${release}-Windows.exe`;
		const { versions } = await Anthelion.komac.analyzeInstaller(url);
		const {
			groups: [version, build],
		} = Anthelion.match(versions.product, /^(\d+(?:\.\d+)+) \(r(\d+)\)$/);

		return { version: `${version}.${build}`, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
