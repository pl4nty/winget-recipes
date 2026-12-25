// ADInstruments' in-app updater reads one LabChart<major>SoftwareUpdateWin.plist catalog per
// LabChart major version; missing catalogs answer 403.
const catalog = (major: number) =>
	`https://www.adinstruments.com/LabChart${major}SoftwareUpdateWin.plist`;
const field = (entry: string, key: string) =>
	new RegExp(`<key>${key}</key>\\s*<string>([^<]*)</string>`, 'i').exec(entry)?.[1];

export default defineShard({
	strategy: async () => {
		const catalogs: string[] = [];
		for (let major = 1; major <= 99; major++) {
			const response = await fetch(catalog(major));
			if (response.ok) catalogs.unshift(await response.text());
			else if (response.status !== 403 && response.status !== 404)
				throw new Error(`${catalog(major)}: ${response.status}`);
			else if (catalogs.length) break;
		}

		// The newest catalog that lists the add-on with an English download wins;
		// the Trigno entry omits DownloadURL, so its file name is built from the catalog version as the CDN names it.
		for (const plist of catalogs) {
			for (const entry of plist.split(/<\/dict>/i)) {
				if (
					field(entry, 'ID') !== 'TrignoWirelessSystem' ||
					(field(entry, 'LanguageID') ?? '5129') !== '5129'
				)
					continue;
				const path =
					field(entry, 'DownloadURL') ??
					(field(entry, 'Version') &&
						`Installers/win/Trigno Wireless_${field(entry, 'Version')}.msi`);
				if (!path) continue;
				// The catalog version drops the msi ProductVersion build that WinGet uses
				return { version: { source: 'display' }, data: { path } };
			}
		}
		throw new Error('TrignoWirelessSystem not found in the LabChart update catalogs');
	},
	urls: ({ data: { path } }) => [encodeURI(`https://cdn.adinstruments.com/${path}`)],
});
